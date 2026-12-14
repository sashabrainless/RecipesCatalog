import { resources, filterResources, sortResourcesByTime } from './catalog.js';

const input = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');
const list = document.querySelector('#items');
const status = document.querySelector('#status');

function render() {
  const found = filterResources(resources, input.value);
  const sorted = sortResourcesByTime(found, sortSelect.value);

  list.replaceChildren();
  for (const item of sorted) {
    const li = document.createElement('li');
    li.textContent = `${item.title} — ${item.category} (${item.minutes} хв)`;
    list.append(li);
  }
  status.textContent = `Знайдено рецептів: ${sorted.length}`;
}

input.addEventListener('input', render);
sortSelect.addEventListener('change', render);
render();