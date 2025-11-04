
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('.content-section');
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 150) {
      sec.classList.add('show');
    }
  });
});
