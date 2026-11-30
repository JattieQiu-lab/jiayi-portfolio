const heroVideo = document.querySelector("#claude");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const saveData = navigator.connection?.saveData;

if ("IntersectionObserver" in window) {
  let autoplayAttempted = false;
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      heroVideo.pause();
    } else if (!autoplayAttempted && !reduceMotion.matches && !saveData) {
      autoplayAttempted = true;
      heroVideo.play().catch(() => {});
    }
  }, { threshold: 0.2 }).observe(heroVideo);
}

const links = Array.from(document.querySelectorAll(".navlinks a"));
const sections = links.map(link => document.querySelector(link.hash));
function updateNavigation() {
  const fromTop = document.querySelector(".top").offsetHeight + 28;
  const activeSection = sections.findLast(section => section.getBoundingClientRect().top <= fromTop) ?? sections[0];
  for (const link of links) {
    if (link.hash === "#" + activeSection.id) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();

const demo = document.querySelector("#rise-demo");
const riseVideo = document.querySelector("#rise-video");
function openLinkedDemo() {
  if (location.hash === "#rise-demo") {
    demo.open = true;
  }
}
window.addEventListener("hashchange", openLinkedDemo);
openLinkedDemo();
demo.addEventListener("toggle", () => {
  if (!demo.open) riseVideo.pause();
});
