const HL = window.HL || {};
HL.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    HL.router.init();
  },
  applyTheme() {
    let t = HL.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = HL.storage.getSettings(); s.theme = theme; HL.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    HL.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for HobbyLog' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    HL.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    HL.utils.toast('Sample data loaded', 'success');
    HL.router.navigate('dashboard');
  }
};
window.HL = HL;
