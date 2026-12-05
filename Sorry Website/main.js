const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

yesBtn.addEventListener("click", () => {
  if (yesBtn.textContent === "Enti?") {
    question.textContent = "Nannu kshaminchu";
    gif.src = "images/sadlife.gif";
    gif.alt = "Edustunna kukkapilla";
    gif.style.objectFit = "contain";
    gif.style.height = "300px";
    gif.style.width = "400px";
    yesBtn.textContent = "Kshaminchaa";
    return;
  }

  question.textContent = "Haha! Naaku munde telusu!";
  gif.src = "images/love.gif";
  gif.alt = "Daggaraga unna rendu elugubantlu";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
});

function repelNoButton(event) {
  const button = noBtn.getBoundingClientRect();
  const pointerX = event.clientX;
  const pointerY = event.clientY;
  const gapX = Math.max(button.left - pointerX, pointerX - button.right, 0);
  const gapY = Math.max(button.top - pointerY, pointerY - button.bottom, 0);

  if (Math.hypot(gapX, gapY) > 45) return;

  const dx = button.left + button.width / 2 - pointerX;
  const dy = button.top + button.height / 2 - pointerY;
  const distance = Math.hypot(dx, dy);
  const maxLeft = Math.max(0, document.documentElement.clientWidth - button.width);
  const maxTop = Math.max(0, document.documentElement.clientHeight - button.height);
  let left = Math.max(0, Math.min(maxLeft, button.left + (distance ? dx / distance : 1) * 105));
  let top = Math.max(0, Math.min(maxTop, button.top + (distance ? dy / distance : 0) * 105));

  const yes = yesBtn.getBoundingClientRect();
  const overlapsYes = left < yes.right && left + button.width > yes.left
    && top < yes.bottom && top + button.height > yes.top;
  if (overlapsYes || Math.hypot(left - button.left, top - button.top) < 45) {
    left = pointerX < (maxLeft + button.width) / 2 ? maxLeft : 0;
    top = pointerY < (maxTop + button.height) / 2 ? maxTop : 0;
  }

  Object.assign(noBtn.style, {
    position: "fixed",
    margin: "0",
    left: left + "px",
    top: top + "px",
  });
}

document.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "touch" && noBtn.offsetWidth) repelNoButton(event);
});
noBtn.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  repelNoButton(event);
});
noBtn.addEventListener("click", (event) => event.preventDefault());

window.addEventListener("resize", () => {
  for (const property of ["position", "margin", "left", "top"]) {
    noBtn.style.removeProperty(property);
  }
});
