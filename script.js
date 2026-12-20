const GEAR_DEGREES_PER_PIXEL = 0.12;

function initServiceTabs() {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = [...document.querySelectorAll('[role="tabpanel"]')];

  function selectTab(index, moveFocus = false) {
    tabs.forEach((tab, i) => {
      const isActive = i === index;
      tab.setAttribute('aria-selected', isActive);
      tab.tabIndex = isActive ? 0 : -1;
      panels[i].hidden = !isActive;
    });

    if (moveFocus) tabs[index].focus();
  }

  function getTargetIndex(key, current) {
    const last = tabs.length - 1;

    if (key === 'ArrowDown' || key === 'ArrowRight') return current === last ? 0 : current + 1;
    if (key === 'ArrowUp' || key === 'ArrowLeft') return current === 0 ? last : current - 1;
    return null;
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(index));

    tab.addEventListener('keydown', (event) => {
      const target = getTargetIndex(event.key, index);
      if (target === null) return;

      event.preventDefault();
      selectTab(target, true);
    });
  });
}

function initGearRotation() {
  const gear = document.getElementById('gear');
  const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!gear || prefersReducedMotion) return;

  let frameRequested = false;

  addEventListener('scroll', () => {
    if (frameRequested) return;

    frameRequested = true;
    requestAnimationFrame(() => {
      gear.style.transform = `rotate(${scrollY * GEAR_DEGREES_PER_PIXEL}deg)`;
      frameRequested = false;
    });
  }, { passive: true });
}

initServiceTabs();
initGearRotation();