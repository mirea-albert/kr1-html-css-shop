document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('order-dialog');
  const openModalHeroBtn = document.getElementById('open-modal-hero');
  const closeModalBtn = document.getElementById('close-order-dialog');
  const orderButtons = document.querySelectorAll('.product-card__button');
  const modalForm = document.getElementById('order-form');
  const productInput = modalForm?.querySelector('[name=product]');
  const modalFormStatus = document.getElementById('form-status');

  const openModal = (productName = '') => {
    if (!modal) return;
    if (productInput) {
      productInput.value = productName;
    }
    if (modalFormStatus) {
      modalFormStatus.textContent = '';
      modalFormStatus.className = 'form-status';
    }
    modal.showModal();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.close();
  };

  if (openModalHeroBtn) {
    openModalHeroBtn.addEventListener('click', () => openModal('Консультация'));
  }

  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const productName = button.getAttribute('data-product') || 'Товар';
      openModal(productName);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  const setupFormValidation = (formElement, statusElement) => {
    if (!formElement) return;

    formElement.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = formElement.querySelector('input[name="name"]');
      const emailInput = formElement.querySelector('input[name="email"]');
      const phoneInput = formElement.querySelector('input[name="phone"]');
      const agreeInput = formElement.querySelector('input[name="agreement"]') || formElement.querySelector('input[name="agree"]');

      const productSelect = formElement.querySelector('select[name="product"]');
      const fields = [nameInput, emailInput, phoneInput, productSelect, agreeInput];
      for (const field of fields) {
        field?.removeAttribute('aria-invalid');
        if (field?.getAttribute('aria-describedby') === statusElement?.id) {
          field?.removeAttribute('aria-describedby');
        }
      }

      const validation = [
        [nameInput, !nameInput.value.trim(), 'Пожалуйста, введите ваше имя.'],
        [emailInput, !emailInput.checkValidity(), 'Пожалуйста, введите корректный e-mail.'],
        [phoneInput, !phoneInput.value.trim(), 'Пожалуйста, введите номер телефона.'],
        [productSelect, productSelect && !productSelect.value, 'Пожалуйста, выберите товар.'],
        [agreeInput, agreeInput && !agreeInput.checked, 'Необходимо согласие на обработку персональных данных.']
      ];
      const firstError = validation.find(([, invalid]) => invalid);

      if (firstError) {
        const [field, , errorMessage] = firstError;
        field.setAttribute('aria-invalid', 'true');
        if (statusElement) field.setAttribute('aria-describedby', statusElement.id);
        if (statusElement) {
          statusElement.textContent = errorMessage;
          statusElement.className = 'form-status form-status--error';
        }
        field.focus();
        return;
      }

      if (statusElement) {
        statusElement.textContent = 'Данные проверены. Это демонстрационная заявка.';
        statusElement.className = 'form-status form-status--success';
      }
      formElement.reset();
    });
  };

  setupFormValidation(modalForm, modalFormStatus);

  const pageOrderForm = document.getElementById('page-order-form');
  const pageFormStatus = document.getElementById('page-form-status');
  setupFormValidation(pageOrderForm, pageFormStatus);
});
const menuToggle = document.querySelector('.site-header__toggle');

menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
});

const themeToggle = document.querySelector('.theme-toggle');
const themeStorageKey = 'cybergear-theme';

function applyTheme(theme) {
  const isLight = theme === 'light';
  document.documentElement.dataset.theme = theme;
  themeToggle?.setAttribute('aria-pressed', String(isLight));
  const themeIcon = themeToggle?.querySelector('span');
  if (themeIcon) themeIcon.textContent = isLight ? '☾' : '☀';
}

try {
  applyTheme(localStorage.getItem(themeStorageKey) === 'light' ? 'light' : 'dark');
} catch {
  applyTheme('dark');
}

themeToggle?.addEventListener('click', () => {
  document.documentElement.classList.add('theme-transitions');
  const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(theme);
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Keep the selected theme for the current page when storage is unavailable.
  }
});

const backToTop = document.querySelector('.back-to-top');

function updateBackToTop() {
  backToTop?.classList.toggle('is-visible', window.scrollY > 120);
}

window.addEventListener('scroll', updateBackToTop, { passive: true });
window.addEventListener('pageshow', updateBackToTop);
updateBackToTop();

const siteSearchIndex = [
  ['Главная', 'Экипировка для киберспорта и популярные товары', 'index.html', 'Раздел'],
  ['Каталог', 'Игровая периферия, цены и характеристики', 'catalog.html', 'Раздел'],
  ['Клавиатура Vortex Pro', 'Механическая клавиатура', 'product.html', 'Товар'],
  ['Мышь Phantom Sensor', 'Игровая мышь', 'product-2.html', 'Товар'],
  ['Гарнитура Titan 7.1', 'Игровые наушники с микрофоном', 'product-3.html', 'Товар'],
  ['Коврик CyberGlide XL', 'Коврик для мыши', 'catalog.html#catalog-product-4', 'Товар'],
  ['Мышь Shadow Wireless', 'Беспроводная игровая мышь', 'catalog.html#catalog-product-5', 'Товар'],
  ['Микрофон StreamCast Pro', 'Микрофон для стримов', 'catalog.html#catalog-product-6', 'Товар'],
  ['Наушники Apex Earbuds', 'Компактные наушники', 'catalog.html#catalog-product-7', 'Товар'],
  ['Держатель CyberBungee', 'Держатель кабеля мыши', 'catalog.html#catalog-product-8', 'Товар'],
  ['Веб-камера StreamCam 2K', 'Камера для стримов', 'catalog.html#catalog-product-9', 'Товар'],
  ['О нас', 'CyberGear, игровой сетап и советы по выбору периферии', 'about.html', 'Раздел'],
  ['Оформление заказа', 'Форма заявки на товар', 'order.html', 'Раздел'],
  ['Контакты', 'Адрес шоурума, карта, телефон +7 (800) 555-35-35, info@cybergear.ru', 'contacts.html', 'Раздел'],
  ['Часто задаваемые вопросы', 'FAQ, доставка, оплата, возврат и гарантия', 'index.html#faq', 'Справка']
];

document.body.insertAdjacentHTML('beforeend', `
  <dialog class="search-dialog" aria-labelledby="search-title">
    <div class="search-dialog__header">
      <h2 id="search-title">Поиск по CyberGear</h2>
      <form method="dialog">
        <button class="search-dialog__close" aria-label="Закрыть">×</button>
      </form>
    </div>
    <input class="search-dialog__input" type="search" aria-label="Поисковый запрос"
      placeholder="Товар, доставка, адрес…" autocomplete="off" autofocus>
    <p class="search-dialog__status" role="status"></p>
    <ul class="search-dialog__results"></ul>
  </dialog>
`);

const searchDialog = document.querySelector('.search-dialog');
const searchInput = searchDialog.querySelector('input');
const searchStatus = searchDialog.querySelector('.search-dialog__status');
const searchResults = searchDialog.querySelector('.search-dialog__results');
const normalizeSearch = text => text.toLowerCase().replaceAll('ё', 'е');

function renderSearchResults() {
  const query = normalizeSearch(searchInput.value.trim());
  const words = query.split(/\s+/);
  const matches = query ? siteSearchIndex.filter(([title, description, , tag]) => {
    const text = normalizeSearch([title, description, tag].join(' '));
    return words.every(word => text.includes(word));
  }) : siteSearchIndex.slice(0, 6);

  searchStatus.textContent = !query ? 'Быстрые ссылки' :
    matches.length ? `Найдено: ${matches.length}` : 'По этому запросу ничего не найдено.';
  searchResults.innerHTML = matches.map(([title, description, url, tag]) => `
    <li><a href="${url}" class="search-result">
      <strong>${title}</strong><span class="search-result__tag">${tag}</span>
      <span class="search-result__description">${description}</span>
    </a></li>
  `).join('');
}

function openSiteSearch() {
  if (!searchDialog.open) searchDialog.showModal();
  renderSearchResults();
  searchInput.focus();
  searchInput.select();
}

document.querySelector('.search-trigger')?.addEventListener('click', openSiteSearch);
searchInput.addEventListener('input', renderSearchResults);
searchResults.addEventListener('click', event => {
  if (event.target.closest('a')) searchDialog.close();
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && !event.altKey && (event.code === 'KeyK' || event.key.toLowerCase() === 'k')) {
    event.preventDefault();
    openSiteSearch();
  }
});

const filtersForm = document.querySelector('.filters-form');

if (filtersForm) {
  const categories = [...filtersForm.querySelectorAll('input[name="category"]')];
  const priceFrom = filtersForm.elements.namedItem('price-from');
  const priceTo = filtersForm.elements.namedItem('price-to');
  const priceError = document.getElementById('price-filter-error');
  const catalogCount = document.getElementById('catalog-count');
  const catalogEmpty = document.getElementById('catalog-empty');
  const products = [...document.querySelectorAll('.catalog-products .product-card')].map(card => ({
    card,
    category: card.dataset.category,
    price: Number(card.querySelector('.product-card__price').textContent.replace(/\D/g, ''))
  }));

  function applyCatalogFilters() {
    const min = priceFrom.value === '' ? 0 : priceFrom.valueAsNumber;
    const max = priceTo.value === '' ? Infinity : priceTo.valueAsNumber;
    priceError.hidden = min <= max;
    if (min > max) {
      priceTo.setAttribute('aria-invalid', 'true');
      priceTo.focus();
      return;
    }
    priceTo.removeAttribute('aria-invalid');

    const selected = new Set(categories.filter(input => input.checked).map(input => input.value));
    let count = 0;
    for (const {card, category, price} of products) {
      const matches = selected.has(category) && price >= min && price <= max;
      card.hidden = !matches;
      if (matches) count += 1;
    }
    catalogCount.textContent = String(count);
    catalogEmpty.hidden = count !== 0;
  }

  filtersForm.addEventListener('submit', event => {
    event.preventDefault();
    applyCatalogFilters();
  });
  filtersForm.addEventListener('reset', () => queueMicrotask(applyCatalogFilters));
}

function calculateDiscountedPrice(price, discountPercent) {
  return Math.round(price * (100 - discountPercent)) / 100;
}

const formatPrice = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 2
});

const priceExample = document.getElementById('price-example');

if (priceExample) {
  const {name, price, discountPercent} = priceExampleProduct;
  const discountedPrice = calculateDiscountedPrice(price, discountPercent);
  const message = `Пример расчёта: ${name} за ${formatPrice.format(price)} при скидке ${discountPercent}% стоила бы ${formatPrice.format(discountedPrice)}.`;
  priceExample.textContent = message;
  console.info(message);
}
