import type { ui } from "@/lib/locale";

type Placement = {
  from: number;
  to: number;
  dx: number;
  dy: number;
};

type Drag = Placement & {
  button: HTMLButtonElement;
  boxes: DOMRect[];
  bounds: DOMRect;
  columns: number;
  pointer?: PointerEvent;
  active: boolean;
};

export function enableSkillDrag(
  t: typeof ui.en,
  grid: HTMLElement,
  status: HTMLElement,
  ready: (keyboard?: boolean) => boolean,
  pause: (active: boolean) => void,
  place: (move: Placement) => void,
  onDrag?: () => void
) {
  const controller = new AbortController();
  const { signal } = controller;
  let drag: Drag | undefined;
  let hold = 0;
  let suppressClick = false;

  function describe(d: Drag, dropped = false) {
    const target = grid.children[d.to];
    const row = grid.hasAttribute("data-board") ? Number(target.getAttribute("data-row")) + 1 : Math.round((d.boxes[d.to].top - d.boxes[0].top) /
      (d.boxes[d.columns].top - d.boxes[0].top)) + 1;
    const column = grid.hasAttribute("data-board") ? Number(target.getAttribute("data-column")) + 1 : Math.round((d.boxes[d.to].left - d.bounds.left) /
      (d.boxes[1].left - d.boxes[0].left)) + 1;
    const name = target.querySelector<HTMLElement>(".skill-tile")?.dataset.name;
    const position = t.position(row, column);
    if (dropped) return name ? `${position} ${t.swapped} ${name}.` : position;
    if (d.to === d.from) return `${position} ${t.original}.`;
    return `${position} ${name ? t.swap + " " + name : t.blank}.`;
  }

  function target(d: Drag, to: number) {
    grid.children[d.to]?.removeAttribute("data-target");
    d.to = to;
    grid.children[to]?.setAttribute("data-target", "");
  }

  function pick() {
    if (!drag) return;
    drag.active = true;
    if (drag.pointer) grid.dispatchEvent(new Event("skill-drag-start"));
    drag.button.dataset.dragging = "";
    if (drag.pointer) drag.button.setPointerCapture(drag.pointer.pointerId);
    target(drag, drag.from);
    status.textContent = t.pick(drag.button.firstElementChild?.getAttribute("data-name") ?? "");
    onDrag?.();
  }

  function start(button: HTMLButtonElement, pointer?: PointerEvent) {
    const children = Array.from(grid.children);
    const from = children.indexOf(button);
    const boxes = children.map(el => el.getBoundingClientRect());
    drag = {
      button, pointer, boxes, bounds: grid.getBoundingClientRect(),
      columns: getComputedStyle(grid).gridTemplateColumns.split(" ").length,
      from, to: from, dx: 0, dy: 0, active: false
    };
    pause(true);
    if (!pointer) pick();
    else if (pointer.pointerType === "touch") hold = window.setTimeout(pick, 275);
  }

  function finish(cancel = false) {
    clearTimeout(hold);
    const d = drag;
    if (!d) return;
    drag = undefined;
    if (d.active) {
      const { button, pointer, from, dx, dy } = d;
      const to = cancel || d.to < 0 ? from : d.to;
      const name = button.firstElementChild?.getAttribute("data-name");
      const destination = to === from ? "" : describe(d, true);
      target(d, -1);
      delete button.dataset.dragging;
      button.style.removeProperty("--drag-x");
      button.style.removeProperty("--drag-y");
      if (pointer) {
        if (button.hasPointerCapture(pointer.pointerId)) button.releasePointerCapture(pointer.pointerId);
        suppressClick = true;
      }
      place({ from, to, dx, dy });
      if (!pointer && !cancel) button.focus({ preventScroll: true });
      status.textContent = to === from ? t.returned(name ?? "") : `${t.dropped(name ?? "")} ${destination}`;
    }
    pause(false);
  }
  const cancel = () => finish(true);

  function follow(d: Drag, event: PointerEvent) {
    const { clientX: x, clientY: y } = event;
    d.dx = x - d.pointer!.clientX;
    d.dy = y - d.pointer!.clientY;
    d.button.style.setProperty("--drag-x", `${d.dx}px`);
    d.button.style.setProperty("--drag-y", `${d.dy}px`);
    const { left, right, top, bottom } = d.bounds;
    if (x < left || x > right || y < top || y > bottom) return target(d, -1);
    if (grid.hasAttribute("data-board")) {
      const button = document.elementFromPoint(x, y)?.closest("button");
      return target(d, button ? Array.from(grid.children).indexOf(button) : -1);
    }
    let nearest = 0, distance = Infinity;
    d.boxes.forEach((box, i) => {
      const delta = Math.hypot(box.left + box.width / 2 - x, box.top + box.height / 2 - y);
      if (delta < distance) {
        distance = delta;
        nearest = i;
      }
    });
    if (nearest !== d.to) target(d, nearest);
  }

  grid.addEventListener("pointerdown", event => {
    suppressClick = false;
    if (drag || !ready() || event.ctrlKey || event.button !== 0 || !event.isPrimary) return;
    if (event.target instanceof HTMLButtonElement) start(event.target, event);
  }, { signal });
  window.addEventListener("pointermove", event => {
    const d = drag;
    if (!d?.pointer || event.pointerId !== d.pointer.pointerId) return;
    if (!d.active) {
      if (Math.hypot(event.clientX - d.pointer.clientX, event.clientY - d.pointer.clientY) < 6) return;
      if (event.pointerType === "touch") return cancel();
      pick();
    }
    follow(d, event);
  }, { signal });
  window.addEventListener("pointerup", event => {
    if (drag?.pointer?.pointerId !== event.pointerId) return;
    if (drag.active) follow(drag, event);
    finish();
  }, { signal });
  grid.addEventListener("click", event => {
    if (!suppressClick || !event.detail) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true, signal });
  // Browsers decide touch-action before the hold finishes. Only cancel the
  // native pan once this contact has actually become a drag.
  grid.addEventListener("touchmove", event => {
    if (drag?.active && drag.pointer && event.cancelable) event.preventDefault();
  }, { passive: false, signal });
  grid.addEventListener("contextmenu", event => {
    if (drag?.pointer?.pointerType === "touch") event.preventDefault();
    else if (drag?.pointer) cancel();
  }, { signal });
  grid.addEventListener("keydown", event => {
    if (!(event.target instanceof HTMLButtonElement) || drag?.pointer) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!event.repeat) {
        if (drag) finish();
        else if (ready(true)) start(event.target);
      }
    } else if (drag && event.key.startsWith("Arrow")) {
      event.preventDefault();
      const { columns, boxes, to } = drag;
      const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns };
      if (grid.hasAttribute("data-board")) {
        const current = grid.children[to] as HTMLElement;
        const horizontal = Math.abs(step[event.key]) === 1;
        const row = Number(current.dataset.row) + (horizontal ? 0 : Math.sign(step[event.key]));
        let distance = Infinity;
        Array.from(grid.children).forEach((child, i) => {
          if (child.getAttribute("data-row") !== String(row)) return;
          if (horizontal && Number(child.getAttribute("data-column")) !== Number(current.dataset.column) + step[event.key]) return;
          const dx = Math.abs(boxes[i].left - boxes[to].left);
          if (dx < distance) {
            distance = dx;
            target(drag!, i);
          }
        });
        status.textContent = describe(drag);
        return;
      }
      const next = to + step[event.key];
      if (!boxes[next] || (Math.abs(step[event.key]) === 1 && boxes[next].top !== boxes[to].top)) return;
      target(drag, next);
      status.textContent = describe(drag);
    }
  }, { signal });
  window.addEventListener("keydown", event => { if (event.key === "Escape") cancel(); }, { signal });
  grid.addEventListener("focusout", () => { if (!drag?.pointer) cancel(); }, { signal });
  grid.addEventListener("pointercancel", cancel, { signal });
  grid.addEventListener("lostpointercapture", cancel, { signal });
  window.addEventListener("blur", cancel, { signal });
  window.addEventListener("resize", cancel, { signal });
  window.addEventListener("scroll", () => {
    if (drag && grid.getBoundingClientRect().top !== drag.bounds.top) cancel();
  }, { signal, passive: true });
  return () => {
    clearTimeout(hold);
    controller.abort();
  };
}
