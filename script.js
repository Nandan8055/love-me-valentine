// ---------------- PAGE ELEMENTS ----------------
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const valYes = document.getElementById("valYes");
const valNo = document.getElementById("valNo");

const loveYes = document.getElementById("loveYes");
const loveNo = document.getElementById("loveNo");

// ---------------- VALENTINE PAGE LOGIC ----------------
const messages = [
  "Are you sure?",
  "Really sure??",
  "Are you positive?",
  "Pookie please...",
  "Just think about it!",
  "If you say no, I will be really sad...",
  "I will be very sad...",
  "I will be very very very sad...",
  "Ok fine, I will stop asking...",
  "Just kidding, say yes please! ❤️"
];

let msgIndex = 0;

valNo.addEventListener("click", () => {
  valNo.textContent = messages[msgIndex];
  msgIndex = (msgIndex + 1) % messages.length;

  const size = parseFloat(getComputedStyle(valYes).fontSize);
  valYes.style.fontSize = `${size * 1.4}px`;
});

valYes.addEventListener("click", () => {
  page1.classList.add("hidden");
  page2.classList.remove("hidden");
});

// ---------------- LOVE PAGE LOGIC ----------------
loveNo.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 120);

  loveNo.style.left = `${x}px`;
  loveNo.style.top = `${y}px`;
});

loveYes.addEventListener("click", () => {
  page2.classList.add("hidden");
  page3.classList.remove("hidden");
});
