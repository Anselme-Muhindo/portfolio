const slides = document.querySelectorAll(".slide");

const dots = document.querySelectorAll(".dot");

const nav = document.querySelectorAll("[data-slide]");

let current = 0;

let lock = false;

function goToSlide(index) {
  if (index < 0 || index >= slides.length) return;

  current = index;

  document.querySelector(".slides").style.transform =
    `translateY(-${current * 100}vh)`;

  slides.forEach((s) => s.classList.remove("active"));

  slides[current].classList.add("active");

  dots.forEach((d) => d.classList.remove("active"));

  dots[current].classList.add("active");
}

/* souris */

window.addEventListener("wheel", (e) => {
  if (lock) return;

  lock = true;

  if (e.deltaY > 0) goToSlide(current + 1);
  else goToSlide(current - 1);

  setTimeout(() => {
    lock = false;
  }, 900);
});

/* clavier */

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") goToSlide(current + 1);

  if (e.key === "ArrowUp") goToSlide(current - 1);
});

/* navigation */

nav.forEach((item) => {
  item.onclick = () => {
    goToSlide(Number(item.dataset.slide));
  };
});

/* swipe mobile */

let startY = 0;

window.addEventListener("touchstart", (e) => {
  startY = e.touches[0].clientY;
});

window.addEventListener("touchend", (e) => {
  let endY = e.changedTouches[0].clientY;

  if (startY - endY > 50) goToSlide(current + 1);

  if (endY - startY > 50) goToSlide(current - 1);
});

/* magnetic button */

const btn = document.querySelector(".magnetic");

btn.addEventListener("mousemove", (e) => {
  const rect = btn.getBoundingClientRect();

  const x = e.clientX - rect.left - rect.width / 2;

  const y = e.clientY - rect.top - rect.height / 2;

  btn.style.transform = `translate(${x * 0.25}px,${y * 0.25}px)`;
});

btn.addEventListener("mouseleave", () => {
  btn.style.transform = "";
});

goToSlide(0);
