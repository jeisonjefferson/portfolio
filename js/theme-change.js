const button = document.getElementById('toggle-theme');
const htmlElement = document.documentElement;

button.addEventListener('click', () => {
  // Verifica qual é o tema atual
  const currentTheme = htmlElement.getAttribute('data-theme');
  
  // Alterna o valor do atributo
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  // Aplica o novo tema no HTML
  htmlElement.setAttribute('data-theme', newTheme);
  
  // (Opcional) Salva a preferência do usuário no navegador
  localStorage.setItem('theme', newTheme);
});

// (Opcional) Carrega o tema salvo anteriormente ao abrir a página
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  htmlElement.setAttribute('data-theme', savedTheme);
}