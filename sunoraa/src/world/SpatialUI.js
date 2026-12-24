/**
 * Damped 2.5D spatial tilt and layered interior depth effects for Sunoraa frames
 * (arrival frame, featured room showcase, and Mussoorie topographic map).
 */
export function initSpatialStages({ reducedMotion, isTouch }) {
  if (reducedMotion || isTouch) return;

  const stages = [...document.querySelectorAll("[data-spatial-stage]")];
  if (!stages.length) return;

  stages.forEach((stage) => {
    const maxTilt = parseFloat(stage.dataset.spatialTilt || "2.2");
    const depthLayers = [...stage.querySelectorAll("[data-spatial-shift]")];

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let active = false;
    let rafId = 0;

    const update = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;

      stage.style.transform = `perspective(1100px) rotateX(${(-cy * maxTilt).toFixed(2)}deg) rotateY(${(cx * maxTilt).toFixed(2)}deg)`;

      depthLayers.forEach((layer) => {
        const shift = parseFloat(layer.dataset.spatialShift || "8");
        layer.style.transform = `translate3d(${(cx * shift).toFixed(2)}px, ${(cy * shift).toFixed(2)}px, 0)`;
      });

      if (active || Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = 0;
      }
    };

    stage.addEventListener(
      "pointermove",
      (e) => {
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        if (!active) {
          active = true;
          if (!rafId) rafId = requestAnimationFrame(update);
        }
      },
      { passive: true }
    );

    stage.addEventListener(
      "pointerleave",
      () => {
        active = false;
        tx = 0;
        ty = 0;
        if (!rafId) rafId = requestAnimationFrame(update);
      },
      { passive: true }
    );
  });
}
