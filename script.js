const filterButtons = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.event-card')];
const filterStatus = document.getElementById('filter-status');

filterButtons.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filterButtons.forEach(item => {
    item.setAttribute('aria-pressed', String(item === button));
  });

  let visible = 0;
  cards.forEach(card => {
    const show = category === 'all' || card.dataset.category === category;
    card.hidden = !show;
    if (show) visible++;
  });

  filterStatus.textContent = `${visible} ${visible === 1 ? 'event' : 'events'} shown.`;
}));

document.getElementById('student-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;

  const status = document.getElementById('form-status');
  status.textContent = 'Thanks for registering. Your demo profile is ready. No data has been sent.';
  status.hidden = false;
  status.focus();
});
