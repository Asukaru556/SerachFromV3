export default function initApp() {
  const formContainer = document.querySelector('.search-form-container');
  const travelsContainer = document.querySelector('.travels');
  const travelsNumberContainer = document.querySelector('.travels-number');

  let allTravels = [];

  const form = document.createElement('form');
  form.className = 'search-form';
  form.innerHTML = `
    <button type="submit" class="show-all-button">Показать всё</button>
    <label for="price_min">Цена от:</label>
    <input type="number" name="price_min" id="price_min" class="price-input" placeholder="0" min="0" />
    <label for="price_max">Цена до:</label>
    <input type="number" name="price_max" id="price_max" class="price-input" placeholder="0" min="0" />
    <button type="button" class="search-button">Применить фильтр</button>
  `;
  formContainer.appendChild(form);

  const renderTravels = (travels) => {
    travelsContainer.innerHTML = '';
    
    travelsNumberContainer.textContent = `Найдено: ${travels.length}`;

    if (travels.length === 0) return;

    const minPrice = Math.min(...travels.map(t => t.price));

    travels.forEach(item => {
      const isCheapest = item.price === minPrice;
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${item.images[0]}" alt="${item.title}" />
        <div class="card-body">
          <h5 class="card-title">${item.title}</h5>
          <p class="card-text">${item.description}</p>
          <h3 class="card-text ${isCheapest ? 'text-success' : ''}">От ${item.price} ₽</h3>
        </div>
      `;
      travelsContainer.appendChild(card);
    });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/travels');
      if (!response.ok) throw new Error();
      
      allTravels = await response.json();
      renderTravels(allTravels);
    } catch (error) {
      travelsContainer.innerHTML = '<p class="error">Ошибка загрузки данных</p>';
      travelsNumberContainer.textContent = '';
    }
  });

  const filterBtn = form.querySelector('.search-button');
  filterBtn.addEventListener('click', () => {
    const min = parseInt(document.getElementById('price_min').value) || 0;
    const max = parseInt(document.getElementById('price_max').value) || Infinity;

    const filtered = allTravels.filter(item => item.price >= min && item.price <= max);
    renderTravels(filtered);
  });
}
