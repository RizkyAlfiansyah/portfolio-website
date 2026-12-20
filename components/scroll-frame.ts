const pending = new Set<() => void>();
let frame = 0;

function flush() {
  frame = 0;
  const updates = Array.from(pending);
  pending.clear();
  for (const update of updates) {
    try {
      update();
    } catch (error) {
      console.error(error);
    }
  }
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

  // Mobile toolbar changes can fire both resize events on every scroll frame.
  let viewportTimer = 0;
  function resizeViewport() {
    if (viewportTimer) return;
    viewportTimer = window.setTimeout(() => {
      viewportTimer = 0;
      resize();
    }, 100);
  }

  const controller = new AbortController();
  const { signal } = controller;
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", resizeViewport, { signal });
  window.visualViewport?.addEventListener("resize", resizeViewport, { signal });
  window.addEventListener("pageshow", resize, { signal });
  document.fonts.ready.then(() => {
    if (!signal.aborted) resize();
  });
  document.fonts.addEventListener("loadingdone", resize, { signal });

  return {
    resize,
    dispose() {
      controller.abort();
      clearTimeout(viewportTimer);
      pending.delete(update);
    }
  };
}
