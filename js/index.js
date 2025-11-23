document
  .querySelector(".container-content-left h4")
  .addEventListener("click", function () {
    const category = document.querySelector(".container-content-category");
    const chevron = this.querySelector("i");
    category.classList.toggle("active");
    this.classList.toggle("active");
  });

const productScroll = document.querySelector(".product-scroll");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const scrollAmount = 250;

prevBtn.addEventListener("click", () => {
  productScroll.scrollLeft -= scrollAmount;
});

nextBtn.addEventListener("click", () => {
  productScroll.scrollLeft += scrollAmount;
});

document.addEventListener("DOMContentLoaded", function () {
  const productContainer = document.querySelector(".product-container");
  productContainer.classList.add("fade-in");
});

const container = document.getElementById("carousel");
const items = container.querySelectorAll(".custom-carousel__item");
const itemCount = items.length;
const angleStep = 360 / itemCount;
let currentIndex = 0;
const radius = 130;

function positionItems() {
  items.forEach((item, i) => {
    const angle = (i - currentIndex) * angleStep;
    const rotateX = angle;
    const translateZ = radius;

    item.style.transform = `rotateX(${rotateX}deg) translateZ(${translateZ}px)`;

    const normalizedAngle = Math.abs(angle % 360);
    const distanceFromCenter = Math.min(normalizedAngle, 360 - normalizedAngle);

    if (distanceFromCenter < angleStep / 2) {
      item.style.opacity = 1;
      item.style.zIndex = 10;
    } else if (distanceFromCenter < angleStep * 1.5) {
      item.style.opacity = 0.8;
      item.style.zIndex = 5;
    } else {
      item.style.opacity = 0.5;
      item.style.zIndex = 1;
    }
  });

  const containerRotation = currentIndex * angleStep;
  container.querySelector(
    ".custom-carousel__container"
  ).style.transform = `translateX(-50%) translateY(-50%) rotateX(${-containerRotation}deg)`;
}

function rotateTo(index) {
  currentIndex = ((index % itemCount) + itemCount) % itemCount;
  positionItems();
}

items.forEach((item, index) => {
  item.addEventListener("click", () => rotateTo(index));
});

positionItems();


