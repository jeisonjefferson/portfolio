(function () {
  const button = document.getElementById('toggle-theme');
  const htmlElement = document.documentElement;

  if (!button) return;

  function updateMetaColorScheme(theme) {
    let metaColorScheme = document.querySelector('meta[name="color-scheme"]');

    if (!metaColorScheme) {
      metaColorScheme = document.createElement('meta');
      metaColorScheme.name = 'color-scheme';
      document.head.appendChild(metaColorScheme);
    }

    metaColorScheme.setAttribute('content', theme);
  }

  function updateButtonState(theme) {
    const isDark = theme === 'dark';
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute(
      'aria-label',
      isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro'
    );
  }

  function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateMetaColorScheme(theme);
    updateButtonState(theme);
  }

  // Sincroniza estado inicial ao carregar a página
  const initialTheme = htmlElement.getAttribute('data-theme') || 'light';
  updateMetaColorScheme(initialTheme);
  updateButtonState(initialTheme);

  // Alterna ao clicar no link/botão
  button.addEventListener('click', (event) => {
    event.preventDefault();
    const currentTheme = htmlElement.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
})();