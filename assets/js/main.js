// Studio Pilote : JavaScript natif, sans bibliothèque, sans cookie, sans envoi de données.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mini-formulaire : ouvre la messagerie du visiteur. Rien n'est envoyé au site ni stocké.
  //    Sans JavaScript, le bouton reste un lien mailto.
  document.querySelectorAll('[data-score-form]').forEach((form) => {
    const link = form.querySelector('.score-form__submit');
    const button = document.createElement('button');
    button.type = 'submit';
    button.className = link.className;
    button.textContent = link.textContent;
    link.replaceWith(button);

    // Une adresse de site doit contenir un point et aucun espace : « monrestaurant.fr », « https://www.monrestaurant.fr ».
    const input = form.querySelector('input');
    input.addEventListener('input', () => {
      const value = input.value.trim();
      input.setCustomValidity(!value || /^[^\s.]+(\.[^\s.]+)+\/?\S*$/.test(value.replace(/^https?:\/\//i, ''))
        ? '' : "Indiquez l'adresse de votre site, par exemple : monrestaurant.fr");
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const body = `Site web : ${input.value.trim()}`;
      location.href = 'mailto:aurelien@studiopilote.com?subject=' +
        encodeURIComponent('Score IA gratuit') + '&body=' + encodeURIComponent(body);
      form.querySelector('.score-form__done').hidden = false;
    });
  });

  // Bouton « Copier l'adresse »
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-copy]');
    if (!button || !navigator.clipboard) return;
    navigator.clipboard.writeText(button.dataset.copy).then(() => {
      button.textContent = 'Adresse copiée';
      setTimeout(() => { button.textContent = "Copier l'adresse"; }, 2500);
    });
  });

  // 2. Boutons « Recevoir mon score gratuit » : défilement doux vers le formulaire du haut, curseur dans le premier champ.
  const target = document.getElementById('score-gratuit');
  document.querySelectorAll('[data-to-form]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      target.querySelector('input').focus({ preventScroll: true });
    });
  });

  // 3. Conversation animée : le texte final est déjà dans le HTML, l'animation ne fait que le révéler.
  const chat = document.querySelector('[data-chat]');
  if (!chat || reduce || !('IntersectionObserver' in window)) return;

  const question = chat.querySelector('.chat__user');
  const text = question.textContent;
  const items = chat.querySelectorAll('.chat__list li');
  const typed = document.createElement('span');
  const dots = document.createElement('span');
  typed.className = 'chat__typed';
  dots.className = 'chat__dots';
  typed.setAttribute('aria-hidden', 'true');
  dots.setAttribute('aria-hidden', 'true');
  dots.innerHTML = '<i></i><i></i><i></i>';
  question.append(typed);
  chat.querySelector('.chat__answer').append(dots);
  chat.classList.add('is-armed');

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const play = async () => {
    for (let i = 1; i <= text.length; i++) {
      typed.textContent = text.slice(0, i);
      await wait(38);
    }
    await wait(300);
    chat.classList.add('is-thinking');
    await wait(1200);
    chat.classList.replace('is-thinking', 'is-answered');
    for (const item of items) {
      await wait(400);
      item.classList.add('is-shown');
    }
  };

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    play();
  }, { threshold: 0.5 });
  observer.observe(chat);
})();
