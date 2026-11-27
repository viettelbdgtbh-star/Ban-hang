"use client";

import { useEffect } from "react";
import { launch, sparkle } from "@/lib/fireworks";

/**
 * Theo dõi vị trí chuột để:
 *  - thẻ có class `fx-card` hiện quầng sáng đúng chỗ con trỏ (biến CSS --mx/--my)
 *  - phần tử có `data-fw="<số>"` (thẻ sản phẩm, danh mục) bắn pháo hoa khi chuột đi vào, mỗi số một kiểu
 *  - vùng `fx-parallax` cho các lớp minh họa dịch nhẹ theo chuột (biến CSS --px/--py, từ -1 đến 1)
 * Chỉ chạy trên thiết bị có chuột và khi người dùng không bật "giảm chuyển động".
 * Dùng một listener chung + requestAnimationFrame nên không ảnh hưởng hiệu năng.
 */
export function PointerFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Pháo hoa: chuột đi vào thẻ -> pháo bay từ đáy thẻ lên vị trí con trỏ rồi nổ.
    // Màn hình cảm ứng: chạm vào thẻ -> nổ ngay tại chỗ chạm.
    let fwEl: HTMLElement | null = null;
    let lastSpark = 0;
    const fwKey = (el: HTMLElement) => Number(el.dataset.fw) || 0;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-fw]") : null;
      if (el && el !== fwEl) {
        const r = el.getBoundingClientRect();
        launch(e.clientX, e.clientY, fwKey(el), Math.min(r.bottom, innerHeight) - 8);
      }
      fwEl = el;
    };
    const onFwMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fwEl || e.timeStamp - lastSpark < 45) return;
      lastSpark = e.timeStamp;
      sparkle(e.clientX, e.clientY, fwKey(fwEl));
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-fw]") : null;
      if (el) launch(e.clientX, e.clientY, fwKey(el));
    };
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointermove", onFwMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    const cleanupFw = () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointermove", onFwMove);
      document.removeEventListener("pointerdown", onDown);
    };

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return cleanupFw;

    let frame = 0;
    let last: PointerEvent | null = null;
    let activeParallax: HTMLElement | null = null;

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;

      const card = target?.closest<HTMLElement>(".fx-card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      const par = target?.closest<HTMLElement>(".fx-parallax") ?? null;
      if (activeParallax && activeParallax !== par) {
        activeParallax.style.setProperty("--px", "0");
        activeParallax.style.setProperty("--py", "0");
      }
      activeParallax = par;
      if (par) {
        const r = par.getBoundingClientRect();
        par.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        par.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (activeParallax) {
        activeParallax.style.setProperty("--px", "0");
        activeParallax.style.setProperty("--py", "0");
        activeParallax = null;
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cleanupFw();
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
