export const resources = [
  { title: 'Омлет із зеленню', category: 'Сніданки', minutes: 10 },
  { title: 'Борщ український', category: 'Перші страви', minutes: 90 },
  { title: 'Сирники класичні', category: 'Сніданки', minutes: 25 },
  { title: 'Салат Цезар', category: 'Салати', minutes: 20 },
  { title: 'Паста Карбонара', category: 'Основні страви', minutes: 30 },
  { title: 'Шарлотка з яблуками', category: 'Десерти', minutes: 50 }
];

export function filterResources(items, query = '') {
  const q = query.trim().toLowerCase();
  return items.filter(item =>
    item.title.toLowerCase().includes(q)
  );
}

export function sortResourcesByTime(items, order = 'none') {
  if (order === 'asc') {
    return [...items].sort((a, b) => a.minutes - b.minutes);
  }
  if (order === 'desc') {
    return [...items].sort((a, b) => b.minutes - a.minutes);
  }
  return [...items];
}