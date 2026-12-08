const lightbox = document.querySelector('.lightbox');
const photos = Array.from(document.querySelectorAll('[data-gallery]'));

if (typeof lightbox.showModal === 'function') {
  const preview = lightbox.querySelector('img');
  const caption = lightbox.querySelector('figcaption');
  let currentPhoto = 0;
  let opener;

  function showPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;
    const link = photos[currentPhoto];
    const thumbnail = link.querySelector('img');
    preview.src = link.href;
    preview.alt = thumbnail.alt;
    caption.textContent = link.nextElementSibling.textContent;
  }

  photos.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(index);
      lightbox.showModal();
    });
  });

  lightbox.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showPhoto(currentPhoto + Number(button.dataset.step)));
  });

  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
    if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
  });

  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener('close', () => opener?.focus());
}
