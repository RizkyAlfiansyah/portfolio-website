const pending = new Set<() => void>();
let frame = 0;

function flush() {
  frame = 0;
  for (const update of pending) update();
  pending.clear();
}

export function onScrollFrame(measure: () => void, render: () => void) {
  let dirty = false;
  function update() {
    if (dirty) measure();
    else render();
    dirty = false;
  }
  function schedule() {
    pending.add(update);
    if (!frame) frame = requestAnimationFrame(flush);
  }
  function resize() {
    dirty = true;
    schedule();
  }

  const controller = new AbortController();
  const { signal } = controller;
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", resize, { signal });
  window.visualViewport?.addEventListener("resize", resize, { signal });
  window.addEventListener("pageshow", resize, { signal });
  document.fonts.ready.then(() => {
    if (!signal.aborted) resize();
  });
  document.fonts.addEventListener("loadingdone", resize, { signal });

  return {
    resize,
    dispose() {
      controller.abort();
      pending.delete(update);
    }
  };
}
