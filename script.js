/* ==========================================================================
   Render Work Flow — interactivity
   1. Accordion open/close for each step card
   2. Scroll-based "in view" highlighting of the current pipeline step
   3. Fixed side rail that tracks progress + jumps to a step on click
   4. Copy-to-clipboard for code snippets
   5. Small terminal status flip once the reader reaches the last step
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const steps = Array.from(document.querySelectorAll(".step"));
  const railDots = document.getElementById("railDots");
  const railFill = document.getElementById("railFill");
  const termStatus = document.getElementById("termStatus");

  /* ---------- 1. Accordion behaviour ---------- */
  steps.forEach((step, index) => {
    const head = step.querySelector(".step-head");
    const body = step.querySelector(".step-body");

    head.addEventListener("click", () => {
      const isOpen = body.classList.contains("open");
      body.classList.toggle("open", !isOpen);
      head.setAttribute("aria-expanded", String(!isOpen));
    });

    // Open the first step by default so the page doesn't look empty on load
    if (index === 0) {
      body.classList.add("open");
      head.setAttribute("aria-expanded", "true");
    }
  });

  /* ---------- 2 & 3. Build the side rail dots ---------- */
  steps.forEach((step, index) => {
    const li = document.createElement("li");
    li.dataset.target = step.id;
    li.title = `Step ${index + 1}`;
    li.addEventListener("click", () => {
      step.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    railDots.appendChild(li);
  });
  const dots = Array.from(railDots.children);

  /* ---------- Scroll tracking via IntersectionObserver ---------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("in-view", entry.isIntersecting);
      });
      updateRail();
    },
    { threshold: 0.35 }
  );
  steps.forEach((step) => observer.observe(step));

  function updateRail() {
    let lastActiveIndex = -1;
    steps.forEach((step, index) => {
      const rect = step.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.6) {
        lastActiveIndex = index;
      }
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === lastActiveIndex);
    });

    const progress = lastActiveIndex >= 0 ? ((lastActiveIndex + 1) / steps.length) * 100 : 0;
    railFill.style.height = progress + "%";

    // Flip the terminal status once the reader reaches the final step
    if (lastActiveIndex === steps.length - 1) {
      termStatus.textContent = "● live";
      termStatus.classList.add("live");
    } else {
      termStatus.textContent = "● building";
      termStatus.classList.remove("live");
    }
  }

  window.addEventListener("scroll", updateRail, { passive: true });
  updateRail();

  /* ---------- 4. Copy-to-clipboard for code blocks ---------- */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const text = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(text);
      } catch (err) {
        // Fallback for environments without clipboard API access
        const textarea = document.createElement("textarea");
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      const original = btn.textContent;
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove("copied");
      }, 1400);
    });
  });
});
