import { Mesh, Vector3 } from "three";
import { createSwitchSound } from "@/lib/switch-sound";
import { build, surface } from "./keyboard-scene";

export async function mountKeyboard(
  grid: HTMLElement,
  canvas: HTMLCanvasElement,
  load: () => Promise<ArrayBuffer>,
  onResize?: () => void,
) {
  const read = () => Array.from(grid.querySelectorAll<HTMLButtonElement>(".skill-cell"));
  let buttons = read();
  const narrow = matchMedia("(width < 768px)");
  let compact = narrow.matches;
  let view = await build(canvas, buttons, compact, true);
  const poses = new Map<HTMLElement, { angle: number; scaleX: number; scaleY: number }>();
  const sound = createSwitchSound(load);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const { signal } = events;
  let visible = false,
    frame = 0,
    hover = -1,
    tiltX = 0,
    tiltY = 0;
  const rest = 3.2;
  const motion = view.caps.map(() => ({ velocity: 0, held: 0, until: 0, landing: 1 }));
  grid.dataset.board = "";

  // The same projection drives the hit polygon and the last frame of each flying tile.
  function project() {
    const { camera, board, caps } = view;
    const rect = canvas.getBoundingClientRect();
    const origin = grid.getBoundingClientRect();
    const point = (x: number, y: number, z: number) => {
      const v = new Vector3(x, y, z).applyMatrix4(board.matrixWorld).project(camera);
      return [rect.left + ((1 + v.x) * rect.width) / 2, rect.top + ((1 - v.y) * rect.height) / 2];
    };

    buttons.forEach((button, i) => {
      const { key } = caps[i],
        { x, y, width, row, column } = key;

      const h = rest + surface(key, 0, 0);
      const [cx, cy] = point(x, y, h);
      const w = width / 2;
      const corners = [
        point(x - w + 1, y + 7.5, h),
        point(x + w - 1, y + 7.5, h),
        point(x + w, y + 3, h),
        point(x + w, y - 9, rest),
        point(x - w, y - 9, rest),
        point(x - w, y + 3, h),
      ];
      const style = button.style;
      const [rx, ry] = point(x + 8.8, y, h);
      const [fx, fy] = point(x, y - 8.8, rest + surface(key, 0, -8.8));
      const size = Math.max(44, Math.hypot(rx - cx, ry - cy) * 1.65);
      poses.set(button, {
        angle: (Math.atan2(ry - cy, rx - cx) * 180) / Math.PI,
        scaleX: (Math.hypot(rx - cx, ry - cy) * 2) / (size - 5),
        scaleY: (Math.hypot(fx - cx, fy - cy) * 2) / (size - 5),
      });
      style.setProperty("--key-size", size + "px");
      style.setProperty("--x", cx - origin.left + "px");
      style.setProperty("--y", cy - origin.top + "px");
      style.setProperty("--sides", (-width / 19) * 67 + "%");
      style.setProperty(
        "--hit",
        "polygon(" +
          corners.map(([a, b]) => "calc(50% + " + (a - cx) + "px) calc(50% + " + (b - cy) + "px)").join(",") +
          ")",
      );
      button.dataset.row = String(row);
      button.dataset.column = String(column);
    });
  }
  function invalidate() {
    if (!signal.aborted && visible && !frame) frame = requestAnimationFrame(render);
  }
  function render() {
    frame = 0;
    if (!visible) return;
    const { board, caps, pitch, draw } = view;
    const step = (value: number, target: number) =>
      reduced.matches || Math.abs(target - value) < 0.0006 ? target : value + (target - value) * 0.29;
    const x = pitch + (reduced.matches ? 0 : tiltX),
      y = reduced.matches ? 0 : tiltY;
    const moving = board.rotation.x !== x || board.rotation.y !== y;
    board.rotation.x = step(board.rotation.x, x);
    board.rotation.y = step(board.rotation.y, y);
    if (moving) invalidate();
    const now = performance.now();
    caps.forEach(({ group, cap, focus }, i) => {
      const state = motion[i];
      if (state.landing < 1) return;
      const down = state.held > 0 || now < state.until;
      if (down && !state.held) invalidate();
      const focused = buttons[i].matches(":focus-visible,[data-target]");
      focus.visible = focused;
      const active = focused || hover === i;
      const z = rest + (down ? -4 : active && !reduced.matches ? 0.85 : 0);
      const delta = z - group.position.z;
      if (reduced.matches || Math.abs(delta) + Math.abs(state.velocity) < 0.006) {
        group.position.z = z;
        state.velocity = 0;
      } else {
        state.velocity = state.velocity * 0.4 + delta * 0.31;
        group.position.z += state.velocity;
        invalidate();
      }
      cap.material.color.copy(caps[i].face).multiplyScalar(down ? 0.66 : 1);
      cap.material.emissive.setHex(down ? 0 : focused ? 0x615343 : active ? 0x373029 : 0);
    });
    draw();
    if (moving) project();
  }
  const inFlight = () => motion.some((state) => state.landing < 1);
  function land(times: Map<HTMLElement, number>) {
    let changed = false;
    buttons.forEach((button, i) => {
      const t = times.get(button) ?? 1;
      const state = motion[i];
      if (t === state.landing) return;
      state.landing = t;
      const { group, mechanism, cap, face } = view.caps[i];
      cap.material.emissive.setHex(0);
      cap.material.color.copy(face);
      group.visible = t >= 0;
      mechanism.visible = !group.visible;
      if (group.visible) group.position.z = rest - 2.8 * Math.sin(Math.PI * t) ** 2;
      state.velocity = 0;
      changed = true;
    });
    if (!changed) return;
    if (inFlight() && (tiltX || tiltY || hover !== -1)) {
      hover = -1;
      tiltX = tiltY = 0;
      invalidate();
    }
    // Paint the handoff synchronously, even when a fast scroll outruns IntersectionObserver.
    view.draw();
  }
  function sync() {
    const { caps } = view;
    const next = read();
    const legends = caps.map(({ logo, key, face }) => ({ logo, key, face }));
    next.forEach((button, i) => {
      const from = buttons.indexOf(button);
      if (from === i) return;
      const slot = caps[i],
        { logo, key, face } = legends[from];
      const p = logo.geometry.getAttribute("position");
      for (let j = 0; j < p.count; j++) {
        const x = p.getX(j),
          y = p.getY(j);
        p.setZ(j, p.getZ(j) + surface(slot.key, x, y) - surface(key, x, y));
      }
      p.needsUpdate = true;
      slot.group.add(logo);
      slot.logo = logo;
      slot.face = face;
    });
    buttons = next;
    project();
    invalidate();
  }
  // A quick click can begin and end between two frames. Keep the travel visible without delaying its sound.
  function press(i: number) {
    const state = motion[i];
    state.held++;
    state.until = performance.now() + 55;
    sound.muted = grid.dataset.muted === "true";
    const audible = !sound.muted;
    sound.press(i);
    invalidate();
    return (cancel = false) => {
      state.held--;
      if (cancel) state.until = 0;
      else if (audible && !signal.aborted) sound.release(i);
      invalidate();
    };
  }
  function tap(i: number) {
    if (i < 0) return;
    const release = press(i);
    window.setTimeout(release, 90);
  }
  grid.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch" || e.buttons || inFlight()) return;
      const box = canvas.getBoundingClientRect();
      tiltX = ((e.clientY - box.top) / box.height - 0.5) * 0.07;
      tiltY = ((e.clientX - box.left) / box.width - 0.5) * 0.09;
      hover = buttons.indexOf(e.target as HTMLButtonElement);
      invalidate();
    },
    { signal },
  );
  grid.addEventListener(
    "pointerleave",
    () => {
      hover = -1;
      tiltX = tiltY = 0;
      invalidate();
    },
    { signal },
  );
  let mouseRelease: ReturnType<typeof press> | undefined;
  let touch = false;
  grid.addEventListener(
    "pointerdown",
    (e) => {
      finishMouse(true);
      if (!e.isPrimary || e.ctrlKey || e.button !== 0 || inFlight()) return;
      touch = e.pointerType === "touch";
      const i = buttons.indexOf(e.target as HTMLButtonElement);
      if (!touch && i >= 0) mouseRelease = press(i);
    },
    { signal },
  );
  function finishMouse(cancel = false) {
    mouseRelease?.(cancel);
    mouseRelease = undefined;
  }
  window.addEventListener(
    "pointerup",
    (e) => {
      if (e.pointerType !== "touch") finishMouse();
    },
    { signal },
  );
  window.addEventListener("contextmenu", () => finishMouse(true), { signal });
  window.addEventListener("blur", () => finishMouse(true), { signal });
  grid.addEventListener("pointercancel", () => finishMouse(true), { signal });
  grid.addEventListener("skill-drag-start", () => finishMouse(true), { signal });
  grid.addEventListener(
    "click",
    (e) => {
      if (!e.ctrlKey && (touch || !e.detail) && !inFlight()) tap(buttons.indexOf(e.target as HTMLButtonElement));
    },
    { signal },
  );
  grid.addEventListener(
    "keydown",
    (e) => {
      if (!e.repeat && (e.key === "Enter" || e.key === " ")) tap(buttons.indexOf(e.target as HTMLButtonElement));
    },
    { signal },
  );
  grid.addEventListener("focusin", invalidate, { signal });
  grid.addEventListener("focusout", invalidate, { signal });
  reduced.addEventListener("change", invalidate, { signal });
  const targets = new MutationObserver(() => {
    sound.muted = grid.dataset.muted === "true";
    invalidate();
  });
  targets.observe(grid, { attributes: true, subtree: true, attributeFilter: ["data-target", "data-muted"] });
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    invalidate();
  });
  visibility.observe(canvas);
  function disposeScene() {
    view.board.traverse((o) => {
      if (o instanceof Mesh) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    view.keyLight.shadow.dispose();
    view.environment.dispose();
    view.map.dispose();
    view.flecks.dispose();
    view.renderer.dispose();
  }
  async function resize(rebuild = false) {
    if (rebuild || compact !== narrow.matches) {
      compact = narrow.matches;
      disposeScene();
      view = await build(canvas, buttons, compact);
      motion.forEach((state) => {
        state.landing = 1;
      });
    } else view.resize();
    project();
    onResize?.();
    invalidate();
  }
  // A restored context has lost the soft-box render target as well as the frame.
  canvas.addEventListener("webglcontextrestored", () => void resize(true), { signal });
  const sizing = new ResizeObserver(() => void resize());
  sizing.observe(canvas);
  sizing.observe(grid);
  sync();
  return {
    sync,
    land,
    poses,
    dispose() {
      events.abort();
      sound.dispose();
      cancelAnimationFrame(frame);
      visibility.disconnect();
      sizing.disconnect();
      targets.disconnect();
      delete grid.dataset.board;
      disposeScene();
      view.renderer.forceContextLoss();
    },
  };
}
