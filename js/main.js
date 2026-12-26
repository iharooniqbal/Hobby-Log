document.addEventListener('DOMContentLoaded', () => {
  HL.router.register('dashboard', el => HL.modules.dashboard.render(el));
  HL.router.register('items', el => HL.modules.items.render(el));
  HL.router.register('logs', el => HL.modules.logs.render(el));
  HL.router.register('settings', el => HL.modules.settings.render(el));
  HL.app.init();
});
