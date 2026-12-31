import { Mesh, Vector3 } from "three";
import { createSwitchSound } from "@/lib/switch-sound";
import { build, surface } from "./keyboard-scene";

export function mountKeyboard(grid: HTMLElement, canvas: HTMLCanvasElement, load: () => Promise<ArrayBuffer>) {
  const read = () => Array.from(grid.querySelectorAll<HTMLButtonElement>(".skill-cell"));
  let buttons = read();
  const { caps, board, camera, renderer, map, flecks, environment, keyLight, draw, resize } = build(canvas, buttons);
  const sound = createSwitchSound(load);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const { signal } = events;
  let visible = false,
    frame = 0,
    down = -1,
    hover = -1,
    tiltX = 0,
    tiltY = 0;
  const rest = 3.2;
  const velocity = caps.map(() => 0);
  grid.dataset.board = "";

  // Project each footprint onto a transparent button. The original grid still reserves space for the hero.
  function project() {
    const rect = canvas.getBoundingClientRect();
    const point = (x: number, y: number, z: number) => {
      const v = new Vector3(x, y, z).applyMatrix4(board.matrixWorld).project(camera);
      return [rect.left + ((1 + v.x) * rect.width) / 2, rect.top + ((1 - v.y) * rect.height) / 2];
    };
    const boxes = buttons.map((b) => b.getBoundingClientRect());
    buttons.forEach((button, i) => {
      const { key } = caps[i],
        { x, y, width, row, column } = key;
      const box = boxes[i];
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
      style.setProperty("--x", (parseFloat(style.getPropertyValue("--x")) || 0) + cx - box.left - box.width / 2 + "px");
      style.setProperty("--y", (parseFloat(style.getPropertyValue("--y")) || 0) + cy - box.top - box.height / 2 + "px");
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
    if (visible && !frame) frame = requestAnimationFrame(render);
  }
  function render() {
    frame = 0;
    if (!visible) return;
    const step = (value: number, target: number) =>
      reduced.matches || Math.abs(target - value) < 0.0006 ? target : value + (target - value) * 0.29;
    const x = -0.61 + (reduced.matches ? 0 : tiltX),
      y = reduced.matches ? 0 : tiltY;
    const moving = board.rotation.x !== x || board.rotation.y !== y;
    board.rotation.x = step(board.rotation.x, x);
    board.rotation.y = step(board.rotation.y, y);
    if (moving) invalidate();
    caps.forEach(({ group, cap }, i) => {
      const focused = buttons[i].matches(":focus-visible,[data-target]");
      const active = focused || hover === i;
      const z = rest + (down === i ? -4 : active && !reduced.matches ? 0.85 : 0);
      const delta = z - group.position.z;
      if (reduced.matches || Math.abs(delta) + Math.abs(velocity[i]) < 0.006) {
        group.position.z = z;
        velocity[i] = 0;
      } else {
        velocity[i] = velocity[i] * 0.4 + delta * 0.31;
        group.position.z += velocity[i];
        invalidate();
      }
      cap.material.color.copy(caps[i].face).multiplyScalar(down === i ? 0.66 : 1);
      cap.material.emissive.setHex(down === i ? 0 : focused ? 0x615343 : active ? 0x373029 : 0);
    });
    draw();
    if (moving) project();
  }
  function sync() {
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
  let timer = 0;
  function tap(i: number) {
    if (i < 0) return;
    sound.muted = grid.dataset.muted === "true";
    const audible = !sound.muted;
    sound.press(i);
    down = i;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      down = -1;
      if (audible) sound.release(i);
      invalidate();
    }, 90);
    invalidate();
  }
  grid.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch" || e.buttons) return;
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
  grid.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType !== "touch" && e.button === 0) {
        clearTimeout(timer);
        down = buttons.indexOf(e.target as HTMLButtonElement);
        invalidate();
      }
    },
    { signal },
  );
  const release = () => {
    if (down !== -1) {
      down = -1;
      invalidate();
    }
  };
  window.addEventListener("pointerup", release, { signal });
  window.addEventListener("blur", release, { signal });
  grid.addEventListener("pointercancel", release, { signal });
  grid.addEventListener("click", (e) => tap(buttons.indexOf(e.target as HTMLButtonElement)), { signal });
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
  const sizing = new ResizeObserver(() => {
    resize();
    project();
  });
  sizing.observe(canvas);
  sizing.observe(grid);
  project();
  return {
    sync,
    dispose() {
      events.abort();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      visibility.disconnect();
      sizing.disconnect();
      targets.disconnect();
      delete grid.dataset.board;
      board.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      keyLight.shadow.dispose();
      environment.dispose();
      map.dispose();
      flecks.dispose();
      renderer.dispose();
    },
  };
}
