document.addEventListener("DOMContentLoaded", () => {
  const supportsFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;
  if (!supportsFinePointer) return;

  const cursorDot = document.createElement("div");
  const cursorRing = document.createElement("div");
  cursorDot.className = "cursor-dot";
  cursorRing.className = "cursor-ring";
  document.body.append(cursorRing, cursorDot);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  const lerp = (start, end, amount) => start + (end - start) * amount;

  const updatePosition = () => {
    ringX = lerp(ringX, mouseX, 0.22);
    ringY = lerp(ringY, mouseY, 0.22);
    cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(updatePosition);
  };

  updatePosition();

  document.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  const interactiveSelectors = [
    "button",
    "a",
    ".button",
    "input",
    "textarea",
    "select",
  ];
  const interactiveElements = Array.from(
    document.querySelectorAll(interactiveSelectors.join(",")),
  );

  interactiveElements.forEach((element) => {
    element.addEventListener("pointerenter", () => {
      cursorRing.classList.add("active");
    });
    element.addEventListener("pointerleave", () => {
      cursorRing.classList.remove("active");
    });
  });

  document.addEventListener("pointerdown", () => {
    cursorRing.classList.add("active");
  });
  document.addEventListener("pointerup", () => {
    cursorRing.classList.remove("active");
  });
});
