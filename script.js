const buttons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    buttons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    cards.forEach((card) => {
      const category = card.dataset.category;
      const matches = filter === 'all' || filter === category;
      card.classList.toggle('is-hidden', !matches);
    });
  });
});
