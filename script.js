const buttons = document.querySelectorAll('.category-btn');
const sections = document.querySelectorAll('.menu-section');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.category;

    buttons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    sections.forEach((section) => {
      if (category === 'all' || section.dataset.category === category) {
        section.classList.remove('hidden');
      } else {
        section.classList.add('hidden');
      }
    });

    if (category !== 'all') {
      const target = document.querySelector(`.menu-section[data-category="${category}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
});
