const form = document.getElementById('productForm');
const productsContainer = document.getElementById('productsContainer');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const title = document.getElementById('title').value.trim();
  const brand = document.getElementById('brand').value.trim();
  const price = document.getElementById('price').value.trim();
  const imageUrl = document.getElementById('imageUrl').value.trim();

  // Yangi karta HTML kodini yaratamiz
  const cardHTML = `
        <div class="card">
          <img src="${imageUrl}" alt="${title}" />
          <div class="title">${title}</div>
          <div class="brand">${brand}</div>
          <div class="price">$${price}</div>
        </div>
      `;

  // productsContainer ichiga yangi kartani qo'shamiz
  productsContainer.insertAdjacentHTML('beforeend', cardHTML);

  // Forma maydonlarini tozalaymiz
  form.reset();
})
