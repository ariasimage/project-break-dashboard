// Elementos del HTML que vamos a usar
const linksForm = document.getElementById('links-form');
const nameInput = document.getElementById('link-name');
const urlInput = document.getElementById('link-url');
const linksErrorEl = document.getElementById('links-error');
const listEl = document.getElementById('links-list');

// Array con los links para guardar en localStorage
const links = JSON.parse(localStorage.getItem('links')) || [];
const saveLinks = () => {
  localStorage.setItem('links', JSON.stringify(links));
};

// Vacía la lista y la vuelve a construir de cero
const renderLinks = () => {
  listEl.innerHTML = '';

  // Por cada link del array crea su <li> con el enlace y el botón de eliminar
  links.forEach((link, index) => {
    const item = document.createElement('li');
    item.classList.add('links__item');

    const anchor = document.createElement('a');
    anchor.classList.add('links__link');
    anchor.href = link.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = link.name;

    const deleteButton = document.createElement('button');
    deleteButton.classList.add('links__delete');
    deleteButton.type = 'button';
    deleteButton.textContent = '×';

    deleteButton.addEventListener('click', () => {
      links.splice(index, 1); // Desde la posición index, quita 1 elemento
      saveLinks();
      renderLinks();
    });

    item.appendChild(anchor);
    item.appendChild(deleteButton);
    listEl.appendChild(item);
  });
};

// Devuelve true si la URL está bien escrita: empieza por https://, no tiene espacios etc
const isValidUrl = (url) => {
  if (!url.startsWith('https://')) {
    return false;
  }

  // Se queda con el dominio: quita 'https://' y corta en la primera '/'
  const domain = url.replace('https://', '').split('/')[0];

  if (url.includes(' ')) {
    return false;
  }
  if (!domain.includes('.')) {
    return false;
  }
  if (domain.startsWith('.') || domain.endsWith('.')) {
    return false;
  }
  return true;
};

// Validación y ejecución del formulario
linksForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const url = urlInput.value.trim(); // Borra espacios vacíos
  const name = nameInput.value.trim(); // Borra espacios vacíos
  if (name === '') {
    linksErrorEl.textContent = 'Escribe un nombre para el link';
    return;
  }

  if (url === '') {
    linksErrorEl.textContent = 'Escribe la URL del link';
    return;
  }

  if (!isValidUrl(url)) {
    linksErrorEl.textContent =
      'Escribe una URL válida que empiece por https:// (ej: https://google.com)';
    return;
  }

  linksErrorEl.textContent = ''; // Borra mensaje de error
  links.push({ name, url }); // Añade el link al array
  saveLinks(); // guarda
  renderLinks(); // pinta
  linksForm.reset(); // resetea formulario
  nameInput.focus(); //pone cursor en el nombre
});

renderLinks();
