const trackFooterView = () => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      // count once per page load
      observer.disconnect();
      // fathom is undefined if the script was blocked
      window.fathom?.trackEvent("footer viewed");
    },
    { threshold: 0.5 }
  );
  observer.observe(document.getElementById("footer"));
};

const footerScrollInit = () => {
  const main = document.getElementById("main");
  window.addEventListener("scroll", () => {
    setCssVars(main, { "--scroll-amount": `${window.scrollY}px` });
  });
};

onClassAdded(document.body, "ready", () => {
  footerScrollInit();
  trackFooterView();
});
