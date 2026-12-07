const filterButtons = document.querySelectorAll('.portfolio-filters button');
const projectCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach(candidate => {
      candidate.setAttribute('aria-pressed', String(candidate === button));
    });

    projectCards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});
