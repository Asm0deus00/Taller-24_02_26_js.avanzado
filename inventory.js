function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const products = [
        { id: 101, name: "mAcBook PrO", price: 2500, inStock: true },
        { id: 102, name: "iPhOnE 15", price: 1200, inStock: false },
        { id: 103, name: "AiRpOds mAx", price: 500, inStock: true },
        { id: 104, name: "iPaD AiR", price: 800, inStock: true },
        { id: 105, name: "ApPle WaTcH", price: 400, inStock: false }
      ];
      resolve(products);
    }, 2000);
  });
}

async function initInventory() {
  let products;
  try {
    products = await getProducts();

    const normalizedProducts = products.map(product => {
      const normalizedName = product.name.toLowerCase().split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      const priceWithTax = product.price * 1.15;
      return {
        id: product.id,
        name: normalizedName,
        priceWithTax: priceWithTax.toFixed(2),
        inStock: product.inStock
      };
    });

    const container = document.getElementById('inventory-container');
    if (!container) return;

    container.innerHTML = '';

    normalizedProducts.forEach(normProduct => {
      const card = document.createElement('div');
      card.id = `product-${normProduct.id}`;
      card.style.border = '1px solid #ccc';
      card.style.padding = '10px';
      card.style.margin = '10px';
      if (!normProduct.inStock) {
        card.style.backgroundColor = '#f0f0f0';
      }

      const nameElem = document.createElement('h3');
      nameElem.textContent = normProduct.name;
      card.appendChild(nameElem);

      const priceElem = document.createElement('p');
      priceElem.textContent = `Precio con impuesto: $${normProduct.priceWithTax}`;
      card.appendChild(priceElem);

      const stockElem = document.createElement('p');
      stockElem.textContent = `En stock: ${normProduct.inStock ? 'Sí' : 'No'}`;
      stockElem.id = `stock-${normProduct.id}`;
      card.appendChild(stockElem);

      const actionButton = document.createElement('button');
      actionButton.textContent = normProduct.inStock ? 'Comprar' : 'No disponible';
      if (!normProduct.inStock) {
        actionButton.disabled = true;
      }
      card.appendChild(actionButton);

      const statusSpan = document.createElement('span');
      statusSpan.id = `status-${normProduct.id}`;
      statusSpan.textContent = ' Comprado';
      statusSpan.style.display = 'none';
      card.appendChild(statusSpan);

      actionButton.addEventListener('click', () => {
        const originalProduct = products.find(p => p.id === normProduct.id);
        if (!originalProduct) return;

        if (originalProduct.inStock) {

          originalProduct.inStock = false;
          normProduct.inStock = false;

          card.style.backgroundColor = '#f0f0f0';
          actionButton.textContent = 'Cancelar compra';
          actionButton.disabled = false;
          statusSpan.style.display = 'inline';
          stockElem.textContent = 'En stock: No';
        } else {
          
          originalProduct.inStock = true;
          normProduct.inStock = true;

          card.style.backgroundColor = '';
          actionButton.textContent = 'Comprar';
          statusSpan.style.display = 'none';
          stockElem.textContent = 'En stock: Sí';
        }
      });

      container.appendChild(card);
    });

  } catch (error) {
    console.error(error);
  }
}