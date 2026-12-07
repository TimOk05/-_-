const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const bookingDialog = document.querySelector('#booking-dialog');
const galleryDialog = document.querySelector('#gallery-dialog');
const enquiryDetails = document.querySelector('.enquiry-details');
const enquiryForm = document.querySelector('#enquiry-form');
const serviceSelect = document.querySelector('#enquiry-service');
const messagePreview = document.querySelector('#message-preview');
const messageText = document.querySelector('#message-text');
const copyStatus = document.querySelector('#copy-status');

function closeMenu(returnFocus = false) {
  mobileMenu.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  if (returnFocus) menuToggle.focus();
}
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  mobileMenu.hidden = isOpen;
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
});
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileMenu.hidden) closeMenu(true);
});
matchMedia('(min-width: 851px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

function showCategory(category) {
  document.querySelectorAll('[data-category]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  });
  document.querySelectorAll('[data-panel]').forEach(panel => {
    panel.hidden = panel.dataset.panel !== category;
  });
}
document.querySelectorAll('[data-category]').forEach(button => {
  button.addEventListener('click', () => showCategory(button.dataset.category));
});
showCategory('lashes');

function clearPreview() {
  messagePreview.hidden = true;
  messageText.textContent = '';
  copyStatus.textContent = '';
}
function updateStudioNote() {
  const studio = document.querySelector('input[name="studio"]:checked').value;
  document.querySelector('#booking-note').textContent = `You’re planning a visit to ${studio}. Select your salon and treatment again on Solo to see availability.`;
  clearPreview();
}
function openBooking(trigger, askQuestion = false) {
  closeMenu();
  enquiryForm.reset();
  document.querySelector('#desired-look').setCustomValidity('');
  clearPreview();
  const service = trigger.dataset.service || '';
  serviceSelect.value = service;
  document.querySelector('#chosen-service').textContent = service ? `Your treatment: ${service}` : 'Find your favourite treatment on Solo.';
  const location = trigger.dataset.location || 'Kirkby-in-Ashfield';
  document.querySelectorAll('input[name="studio"]').forEach(radio => { radio.checked = radio.value === location; });
  updateStudioNote();
  enquiryDetails.open = askQuestion;
  bookingDialog.showModal();
  document.body.classList.add('modal-open');
  bookingDialog.scrollTop = 0;
  if (askQuestion) {
    serviceSelect.value = 'I’d like some advice';
    serviceSelect.focus();
  }
}
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => openBooking(button)));
document.querySelectorAll('[data-enquiry]').forEach(button => button.addEventListener('click', () => openBooking(button, true)));
document.querySelectorAll('input[name="studio"]').forEach(radio => radio.addEventListener('change', updateStudioNote));

document.querySelectorAll('.gallery-open').forEach(button => {
  button.addEventListener('click', () => {
    const img = document.querySelector('#gallery-image');
    img.src = button.dataset.image;
    img.alt = button.querySelector('img').alt;
    document.querySelector('#gallery-caption').textContent = button.dataset.caption;
    galleryDialog.showModal();
    document.body.classList.add('modal-open');
  });
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open');
  });
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
});

enquiryForm.addEventListener('input', () => {
  document.querySelector('#desired-look').setCustomValidity('');
  clearPreview();
});
enquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  const look = document.querySelector('#desired-look');
  if (!look.value.trim()) {
    look.setCustomValidity('Please tell Ell a little about the look you have in mind.');
    look.reportValidity();
    return;
  }
  const studio = document.querySelector('input[name="studio"]:checked').value;
  const day = document.querySelector('#preferred-day').value.trim();
  const question = document.querySelector('#prep-question').value.trim();
  const lines = [`Hi Ell! I’m interested in ${serviceSelect.value.toLowerCase()} at your ${studio} studio.`, `The look I have in mind: ${look.value.trim()}.`];
  if (day) lines.push(`My preferred day: ${day}.`);
  if (question) lines.push(`I also wanted to ask: ${question}`);
  lines.push('Could you let me know what you’d recommend and whether I need a patch test? Thank you!');
  messageText.textContent = lines.join('\n\n');
  messagePreview.hidden = false;
  copyStatus.textContent = '';
  messagePreview.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
});
document.querySelector('#copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(messageText.textContent);
    copyStatus.textContent = 'Copied. You can paste your message into Instagram. Nothing has been sent.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(messageText);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Automatic copying is unavailable. Your message is selected — copy it using your browser. Nothing has been sent.';
  }
});
