// Soft shadow on the header once the page scrolls
const header = document.querySelector('header');
// "Back to top" button: fades and slides up after scrolling down
const toTop = document.querySelector('.to-top');

const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
  toTop.classList.toggle('show', window.scrollY > 400);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTop.addEventListener('click', () => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
});
