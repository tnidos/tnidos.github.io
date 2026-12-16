/* Bouton de thème : coucher de soleil (par défaut) ou néon. Le choix est gardé dans le navigateur. */
{
  const root = document.documentElement;
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
  const NEON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-toggle';
  const render = () => {
    const neon = root.dataset.theme === 'neon';
    // Le bouton montre le thème vers lequel il fait passer
    btn.innerHTML = neon ? SUN + '<span>Coucher de soleil</span>' : NEON + '<span>Néon</span>';
    btn.setAttribute('aria-label', neon ? 'Passer au thème coucher de soleil' : 'Passer au thème néon');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = neon ? '#0a0614' : '#fff3ea';
  };
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'neon' ? 'sunset' : 'neon';
    try { localStorage.setItem('tn-theme', root.dataset.theme); } catch (e) {}
    render();
  });
  render();
  const row = document.querySelector('.nav-row');
  if (row) row.insertBefore(btn, row.querySelector('.menu-toggle, .back'));
}
