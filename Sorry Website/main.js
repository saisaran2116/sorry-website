const letter = document.querySelector(".letter");
const heading = document.querySelector(".question");
const bodyCopy = document.querySelector(".body-copy");
const picture = document.querySelector(".picture");
const progress = document.querySelector(".progress");
const pageCount = document.querySelector(".page-count");
const yes = document.querySelector(".yes-btn");
const no = document.querySelector(".no-btn");
const noSlot = document.querySelector(".no-slot");
const replay = document.querySelector(".replay");

const pages = [
  {
    title: ["Okkasaari", "vinu!"],
    message: "Neetho oka chinna maata cheppaali.",
    illustration: "Uttaraanni andistunna chinna kundelu",
    progress: "Moodu bhaagaallo modatidi",
    reply: "Enti?",
  },
  {
    title: ["Nannu", "kshaminchu."],
    message: "Ninnu baadhapettinanduku naaku nijanga baadhaga undi.",
    illustration: "Thala vanchi, chethilo puvvu pattukunna kundelu",
    progress: "Moodu bhaagaallo rendavadi",
    reply: "Kshaminchaa",
  },
  {
    title: ["Naaku munde", "telusu!"],
    message: "Nuvvu navvithe naaku anthe chaalu.",
    illustration: "Okarinokaru kougilinchukunna rendu kundellu",
    progress: "Moodu bhaagaallo chivaridi",
  },
];

let currentPage = 0;

function returnNoButton() {
  no.style.removeProperty("position");
  no.style.removeProperty("left");
  no.style.removeProperty("top");
}

function turnPage(index) {
  currentPage = index;
  const page = pages[index];
  const last = index === pages.length - 1;
  returnNoButton();
  letter.dataset.page = index + 1;
  heading.firstElementChild.textContent = page.title[0];
  heading.lastElementChild.textContent = page.title[1];
  bodyCopy.textContent = page.message;
  picture.setAttribute("aria-label", page.illustration);
  progress.setAttribute("aria-label", page.progress);
  pageCount.textContent = (index + 1) + " / " + pages.length;
  document.querySelectorAll(".progress-dots i").forEach((dot, i) => {
    dot.classList.toggle("filled", i <= index);
  });
  yes.hidden = noSlot.hidden = last;
  replay.hidden = !last;
  if (!last) yes.firstElementChild.textContent = page.reply;
  (last ? replay : yes).focus({ preventScroll: true });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    picture.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 380 });
  }
}

yes.addEventListener("click", () => turnPage(currentPage + 1));
replay.addEventListener("click", () => turnPage(0));

function repelNoButton(event) {
  if (noSlot.hidden) return;
  const rect = no.getBoundingClientRect();
  const x = event.clientX;
  const y = event.clientY;
  const gapX = Math.max(rect.left - x, x - rect.right, 0);
  const gapY = Math.max(rect.top - y, y - rect.bottom, 0);
  if (Math.hypot(gapX, gapY) > 32) return;

  const dx = rect.left + rect.width / 2 - x;
  const dy = rect.top + rect.height / 2 - y;
  const distance = Math.hypot(dx, dy);
  const right = Math.max(8, document.documentElement.clientWidth - rect.width - 8);
  const bottom = Math.max(8, document.documentElement.clientHeight - rect.height - 8);
  let left = Math.max(8, Math.min(right, rect.left + (distance ? dx / distance : 1) * 110));
  let top = Math.max(8, Math.min(bottom, rect.top + (distance ? dy / distance : 0) * 110));

  const reply = yes.getBoundingClientRect();
  const overlapsReply = (left, top) => left < reply.right && left + rect.width > reply.left
    && top < reply.bottom && top + rect.height > reply.top;

  if (overlapsReply(left, top) || Math.hypot(left - rect.left, top - rect.top) < 40) {
    const corners = [[8, 8], [right, 8], [8, bottom], [right, bottom]];
    const clear = corners.filter(([cx, cy]) => !overlapsReply(cx, cy));
    const distanceFromPointer = ([cx, cy]) => Math.hypot(cx + rect.width / 2 - x, cy + rect.height / 2 - y);
    [left, top] = (clear.length ? clear : corners).sort((a, b) => distanceFromPointer(b) - distanceFromPointer(a))[0];
  }

  Object.assign(no.style, { position: "fixed", left: left + "px", top: top + "px" });
}

document.addEventListener("pointermove", event => {
  if (event.pointerType !== "touch") repelNoButton(event);
});
no.addEventListener("pointerdown", event => {
  event.preventDefault();
  repelNoButton(event);
});
no.addEventListener("click", event => event.preventDefault());
window.addEventListener("resize", returnNoButton);
