document.addEventListener("DOMContentLoaded", () => {
  const flowSteps = document.querySelectorAll(".flow__step");
  const faqSection = document.querySelector(".faq");

  // --- PC時：ホバーでfaqセクションを下にずらす ---
  function onEnter() {
    faqSection.classList.add("move-down");
  }
  function onLeave() {
    faqSection.classList.remove("move-down");
  }
  function addHover() {
    flowSteps.forEach(step => {
      step.addEventListener("mouseenter", onEnter);
      step.addEventListener("mouseleave", onLeave);
    });
  }
  function removeHover() {
    flowSteps.forEach(step => {
      step.removeEventListener("mouseenter", onEnter);
      step.removeEventListener("mouseleave", onLeave);
    });
  }
  function setupHover() {
    if (window.innerWidth > 1079) {
      addHover();
    } else {
      removeHover();
    }
  }

  setupHover();
  window.addEventListener("resize", setupHover);

  // --- SP/タブレット：開閉処理 ---
  if (window.innerWidth <= 1079) {
    const steps = document.querySelectorAll(".flow__step");

    steps.forEach((step, index) => {
      const main = step.querySelector(".flow__main");
      const hover = step.querySelector(".flow__hover");

      // 初期状態でSTEP1のみ開く
      if (index === 0) {
        step.classList.add("active");
        hover.style.maxHeight = hover.scrollHeight + "px";
        // hover.style.opacity = 1;
      }

      const toggleStep = () => {
        const isOpen = step.classList.contains("active");

        if (isOpen) {
          // 閉じる処理（スムーズに）
          hover.style.maxHeight = hover.scrollHeight + "px"; // 高さを一旦セット
          requestAnimationFrame(() => {
            step.classList.remove("active");
            hover.style.maxHeight = "0px";
            // hover.style.opacity = 0;
          });
        } else {
          // 開く処理（スムーズに）
          step.classList.add("active");
          hover.style.maxHeight = hover.scrollHeight + "px";
          // hover.style.opacity = 1;
        }
      };

      main.addEventListener("click", toggleStep);
    });
  }
});

  // --- 実例スライダー：タッチ中はアニメーション停止（タブレット・SP） ---
  const sliderTrack = document.querySelector(".slider_track");
  if (sliderTrack && window.innerWidth <= 1079) {
    const pause = () => sliderTrack.style.animationPlayState = "paused";
    const resume = () => sliderTrack.style.animationPlayState = "running";

    sliderTrack.addEventListener("touchstart", pause);
    sliderTrack.addEventListener("touchend", resume);
    sliderTrack.addEventListener("touchcancel", resume);
  }

  // --- Q&Aセクション：アコーディオン開閉 + 角丸スムーズに ---
  const accordionBtns = document.querySelectorAll('.accordion__btn');
  accordionBtns.forEach(btn => {
    const content = btn.nextElementSibling;
    const inner = content.querySelector('.accordion__inner');

    btn.style.transition = 'border-radius 0.3s';

    btn.addEventListener('click', () => {
      const isOpen = btn.classList.contains('active');

      if (isOpen) {
        btn.classList.remove('active');
        content.classList.remove('open');
        inner.style.maxHeight = inner.scrollHeight + 'px';

        setTimeout(() => {
          inner.style.maxHeight = '0';
        }, 10);

        btn.style.borderBottomLeftRadius = '0';
        btn.style.borderBottomRightRadius = '0';

        btn.addEventListener('transitionend', () => {
          if (!btn.classList.contains('active')) {
            btn.style.borderBottomLeftRadius = '10px';
            btn.style.borderBottomRightRadius = '10px';
          }
        }, { once: true });
      } else {
        btn.classList.add('active');
        content.classList.add('open');
        inner.style.maxHeight = inner.scrollHeight + 'px';

        btn.style.borderBottomLeftRadius = '0';
        btn.style.borderBottomRightRadius = '0';
      }
    });
  });
