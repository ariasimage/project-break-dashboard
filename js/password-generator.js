// Elementos del HTML que vamos a usar
const passwordForm = document.getElementById('password-form');
const lengthInput = document.getElementById('password-length');
const passwordErrorEl = document.getElementById('password-error');
const resultEl = document.getElementById('password-result');

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+';
// Los cuatro grupos juntos, para rellenar con caracteres de cualquier tipo
const ALL_CHARACTERS = UPPERCASE + LOWERCASE + NUMBERS + SYMBOLS;

// Recibe un grupo de caracteres y devuelve uno de ellos al azar
const getRandomCharacter = (characters) => {
  const index = Math.floor(Math.random() * characters.length);
  return characters[index];
};

// Recibe la longitud y devuelve una contraseña con al menos uno de cada
const generatePassword = (length) => {
  const chars = [
    getRandomCharacter(UPPERCASE),
    getRandomCharacter(LOWERCASE),
    getRandomCharacter(NUMBERS),
    getRandomCharacter(SYMBOLS),
  ];
  // Rellena el resto de la contraseña con caracteres de cualquier tipo
  for (let i = chars.length; i < length; i++) {
    chars.push(getRandomCharacter(ALL_CHARACTERS));
  }

  // Une el array en un solo texto
  return chars.join('');
};

// Se ejecuta al enviar el formulario, valida la longitud y muestra la contraseña o el error
passwordForm.addEventListener('submit', (event) => {
  event.preventDefault();

  // value siempre es texto: Number() lo convierte y devuelve NaN si no es un número
  const length = Number(lengthInput.value);

  // isInteger descarta los textos (NaN) y los decimales. El campo vacío se convierte en 0 y lo frena length < 12
  if (!Number.isInteger(length) || length < 12 || length > 50) {
    passwordErrorEl.textContent = 'La longitud debe ser un número entre 12 y 50';
    resultEl.textContent = ''; // vaciamos resultado
    return;
  }

  passwordErrorEl.textContent = ''; // Se borra el error
  resultEl.textContent = generatePassword(length); // Mostramos contraseña
});
