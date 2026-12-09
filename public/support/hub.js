const search = document.querySelector('.model-search');
const query = document.querySelector('#model-query');
const results = document.querySelector('#model-results');
const status = document.querySelector('#model-status');
const normalizeModel = text => text.trim().toLowerCase().replace(/[\s-]+/g, '');
const groups = [...results.querySelectorAll('.model-section')].map(section => ({
  section,
  cards: [...section.querySelectorAll('.product-card')].map(card => ({
    item: card.closest('li'),
    model: normalizeModel(card.querySelector('.product-label').firstChild.textContent)
  }))
}));

function filterModels() {
  const term = normalizeModel(query.value);
  let count = 0;
  for (const {section, cards} of groups) {
    let groupCount = 0;
    for (const {item, model} of cards) {
      item.hidden = !model.includes(term);
      if (!item.hidden) groupCount += 1;
    }
    section.hidden = groupCount === 0;
    count += groupCount;
  }
  status.textContent = !term ? '' : count ? `${count} ${count === 1 ? 'model' : 'models'} found` : 'No matching models. Check the model name or contact support below.';
}

query.addEventListener('input', filterModels);
search.addEventListener('submit', event => {
  event.preventDefault();
  filterModels();
  results.focus();
});
