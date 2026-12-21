export const useTheme = () => {
  const themeSwitcher = document.querySelector('.data-theme-switcher');
  const bodyTheme = document.querySelector('body');

  if (!themeSwitcher) return;

  const theme = localStorage.getItem('theme') || 'light';
  bodyTheme.dataset.theme = theme; // 1. Было bodyTheme = theme;

  if (theme === 'dark') {
    themeSwitcher.checked = true; // 2. Включаем галочку, если тема тёмная
  }

  themeSwitcher.addEventListener('change', () => {
    if (themeSwitcher.checked) {
      bodyTheme.dataset.theme = 'dark';
      localStorage.setItem('theme', 'dark');
    } else {
      bodyTheme.dataset.theme = 'light';
      localStorage.setItem('theme', 'light');
    }
  });
};
