const menu = document.querySelector('.menu');
if (menu) {
  const nav = document.querySelector('#nav');
  const small = matchMedia('(max-width: 940px)');
  const setMenu = (open) => {
    menu.hidden = !small.matches;
    nav.hidden = small.matches && !open;
    menu.setAttribute('aria-expanded', String(open && small.matches));
  };
  setMenu(false);
  small.addEventListener('change', () => setMenu(false));
  menu.addEventListener('click', () => setMenu(nav.hidden));
  nav.addEventListener('click', (event) => {
    if (!small.matches || !event.target.closest('a')) return;
    setMenu(false);
    if (!event.target.hash) return;
    const section = document.querySelector(event.target.hash);
    section?.setAttribute('tabindex', '-1');
    section?.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
}

const brief = document.querySelector('#brief');
if (brief) {
  const needs = brief.elements.needs;
  needs.addEventListener('input', () => needs.setCustomValidity(''));
  brief.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!needs.value.trim()) {
      needs.setCustomValidity('請填寫需求簡述。');
      needs.reportValidity();
      return;
    }
    const content = ['碼上有單數位整合｜需求摘要', '', brief.elements.topic.value, '', needs.value.trim()].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\ufeff', content], { type: 'text/plain;charset=utf-8' }));
    const download = document.createElement('a');
    download.href = url;
    download.download = '碼上有單-需求摘要.txt';
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    document.querySelector('#brief-status').textContent = '已產生需求摘要，請查看瀏覽器下載。';
  });
}
