const observedElements = document.querySelectorAll("[data-scrollobserver-animation]");

const observerOptions = {
  root: null,
  threshold: 0.5,
};

function handeIntersection(entries, observer) {
  entries.forEach((entry) => {
    let el = entry.target;
    let animationClass = el.dataset.scrollobserverAnimation;
    if (!entry.isIntersecting) {
      el.classList.add(animationClass);
    }
    if (entry.isIntersecting) {
      el.classList.add("is-inview");
      observer.unobserve(el);
    }
  });
}

function init() {
  const scrollObserver = new IntersectionObserver(handeIntersection, observerOptions);

  observedElements.forEach((el) => {
    scrollObserver.observe(el);
  });
}

export { init };
