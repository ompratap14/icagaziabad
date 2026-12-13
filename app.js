const menu = document.querySelector('.menu');
const galleryPreview = document.querySelector('.band .gallery');
if (galleryPreview) {
  const galleryAction = document.createElement('div');
  galleryAction.className = 'actions';
  const galleryLink = document.createElement('a');
  galleryLink.href = 'gallery.html';
  galleryLink.className = 'btn';
  galleryLink.textContent = 'View Full Gallery';
  galleryAction.append(galleryLink);
  galleryPreview.after(galleryAction);
}
const links = document.querySelector('.links');
menu?.setAttribute('aria-label', 'Open navigation');
menu?.addEventListener('click', () => links?.classList.toggle('open'));

const erpUrl = 'https://edumaxim.org/';
function erpLink(className = '') {
  const link = document.createElement('a');
  link.href = erpUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'ERP Login';
  link.className = className;
  return link;
}
document.querySelectorAll('.links').forEach(nav => {
  nav.insertBefore(erpLink('erp-link'), nav.querySelector('.btn'));
});
document.querySelectorAll('.footer-grid').forEach(footer => {
  const section = document.createElement('div');
  const heading = document.createElement('h3');
  heading.textContent = 'School portal';
  section.append(heading, erpLink());
  footer.append(section);
});

const fieldNames = {
  admissions: ['parent_name', 'phone', 'email', 'class_applying_for', 'message'],
  contact: ['name', 'phone', 'email', 'message']
};
document.querySelectorAll('.enquiry-form').forEach(form => {
  const kind = location.pathname.includes('admissions') ? 'admissions' : 'contact';
  form.action = 'https://formsubmit.co/indianchildrensacademy2001@gmail.com';
  form.method = 'POST';
  form.querySelectorAll('input, select, textarea').forEach((field, index) => {
    field.name = fieldNames[kind][index];
  });
  const subject = document.createElement('input');
  subject.type = 'hidden';
  subject.name = '_subject';
  subject.value = kind === 'admissions' ? 'Indian Children\'s Academy — Admission enquiry' : 'Indian Children\'s Academy — Website message';
  const trap = document.createElement('input');
  trap.type = 'text';
  trap.name = '_honey';
  trap.tabIndex = -1;
  trap.autocomplete = 'off';
  trap.setAttribute('aria-hidden', 'true');
  trap.style.display = 'none';
  form.prepend(subject, trap);
  form.querySelector('.notice')?.remove();
});

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const animatedItems = document.querySelectorAll('.card, .stat, .step, .photo-stack, .gallery img, .section-head h2, .section-head p, .split h2, .split p, .cta-box h2, .cta-box p, .page-hero h1, .page-hero p, .hero-content > p, .hero-content > .eyebrow');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  animatedItems.forEach((item, index) => {
    item.classList.add('reveal');
    item.classList.add(index % 2 === 0 ? 'enter-left' : 'enter-right');
    item.style.setProperty('--entrance-delay', `${index % 3 * 180}ms`);
    revealObserver.observe(item);
  });
}

const schoolHeading = document.querySelector('#campus h1');
if (schoolHeading && !motionPreference.matches) {
  const title = schoolHeading.textContent.trim();
  schoolHeading.setAttribute('aria-label', title);
  schoolHeading.classList.add('typing-title');
  schoolHeading.replaceChildren();
  const letters = [];
  title.split(' ').forEach((word, wordIndex) => {
    if (wordIndex) schoolHeading.append(document.createTextNode(' '));
    const wordSpan = document.createElement('span');
    wordSpan.className = 'typing-word';
    wordSpan.setAttribute('aria-hidden', 'true');
    for (const character of word) {
      const letter = document.createElement('span');
      letter.className = 'typing-letter';
      letter.textContent = character;
      wordSpan.append(letter);
      letters.push(letter);
    }
    schoolHeading.append(wordSpan);
  });
  let position = 0;
  let typingTimer;
  function finishTyping() {
    clearTimeout(typingTimer);
    letters.forEach(letter => {
      letter.classList.add('written');
      letter.classList.remove('writing');
    });
  }
  function writeLetter() {
    if (motionPreference.matches) return finishTyping();
    letters[position - 1]?.classList.remove('writing');
    if (position === letters.length) return;
    letters[position].classList.add('written', 'writing');
    position += 1;
    typingTimer = setTimeout(writeLetter, 150);
  }
  typingTimer = setTimeout(writeLetter, 500);
  motionPreference.addEventListener('change', event => {
    if (event.matches) finishTyping();
  });
}

if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll('.card, .step').forEach(card => {
    card.addEventListener('pointermove', event => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-5px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}


const frames = [...document.querySelectorAll('#campus .frame')];
if (frames.length) {
  const [prev,next,toggle] = document.querySelectorAll('.controls button');
  let index = Math.max(0, frames.findIndex(frame => frame.classList.contains('showing'))), timer;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function schedule(){
    clearTimeout(timer);
    if (!paused) timer = setTimeout(()=>step(1),6000);
    toggle.textContent = paused ? '▶' : 'Ⅱ';
    toggle.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');
  }
  function step(delta){
    frames[index].classList.remove('showing');
    index = (index+delta+frames.length)%frames.length;
    frames[index].classList.add('showing');
    document.querySelector('.controls span').textContent = '0'+(index+1)+' / 04';
    schedule();
  }
  prev.onclick=()=>step(-1);
  next.onclick=()=>step(1);
  toggle.onclick=()=>{paused=!paused;schedule()};
  schedule();
}
