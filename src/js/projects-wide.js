// La largeur de la liste des projets suit le scroll : elle s'élargit en montant
// dans l'écran et se resserre quand on remonte.
(() => {
  const blocks = document.querySelectorAll('.projects-list');
  const update = () => blocks.forEach(el => {
    const box = el.parentElement.getBoundingClientRect();
    if (!box.width) return; // page masquée
    // 0 quand le haut du bloc est à 90 % de l'écran, 1 quand il atteint 30 %
    // (ou le plus haut qu'il puisse monter, pour les blocs en bas de page)
    const top = el.getBoundingClientRect().top, page = el.closest('.page');
    const start = innerHeight * .9;
    const end = Math.max(innerHeight * .3, top - (page.scrollHeight - page.clientHeight - page.scrollTop));
    const p = start > end ? Math.min(1, Math.max(0, (start - top) / (start - end))) : 1;
    el.style.marginLeft = -box.left * p + 'px';
    el.style.marginRight = (box.right - document.documentElement.clientWidth) * p + 'px';
  });

  // Études de cas et page À propos : taille d'origine en haut de page, pleine largeur dès qu'on a scrollé d'un demi-écran.
  const studies = document.querySelectorAll('.case-study, .who');
  // Largeur d'origine lue une fois : remettre le bloc à sa taille pour la mesurer
  // raccourcirait la page en plein scroll et bloquerait avant la fin.
  const bases = new Map([...studies].map(el => [el, parseFloat(getComputedStyle(el).maxWidth) || Infinity]));
  const updateStudies = () => studies.forEach(el => {
    const page = el.closest('.page');
    if (!page.clientWidth) return;
    const p = Math.min(1, page.scrollTop / (innerHeight * .5));
    if (!p) {
      el.style.minWidth = el.style.maxWidth = el.style.marginInline = el.style.paddingInline = '';
      return;
    }
    const css = getComputedStyle(page);
    const content = page.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
    const base = Math.min(content, bases.get(el));
    const width = base + (page.clientWidth - base) * p;
    el.style.maxWidth = width + 'px';
    el.style.width = '100%';
    el.style.minWidth = width + 'px';
    el.style.marginInline = (content - width) / 2 + 'px';
    el.style.paddingInline = `calc(${p} * clamp(24px, 5vw, 80px))`;
  });
  addEventListener('scroll', updateStudies, { passive: true, capture: true });
  addEventListener('resize', updateStudies);

  addEventListener('scroll', update, { passive: true, capture: true });
  addEventListener('resize', update);
  update();
})();

// Header : toute la largeur en haut de page, il se recentre au rythme du défilement.
(() => {
  const nav = document.querySelector('.nav');
  const update = () => nav.style.setProperty('--nav-p', Math.min(1, (document.querySelector('.page--active')?.scrollTop || 0) / (innerHeight * .5)));
  addEventListener('scroll', update, { passive: true, capture: true });
  // changement de page : pas forcément d'événement scroll
  const pages = new MutationObserver(update);
  document.querySelectorAll('.page').forEach(p => pages.observe(p, { attributes: true, attributeFilter: ['class'] }));
  update();
})();
