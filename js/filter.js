document.addEventListener("DOMContentLoaded", function () {
  console.log("Intersection Observer initialized");
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.2,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        console.log("Element in view:", entry.target);
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const elements = document.querySelectorAll(
    ".recent-viewed-title, .product-card"
  );
  elements.forEach((element) => {
    console.log("Observing element:", element);
    observer.observe(element);
  });
});
