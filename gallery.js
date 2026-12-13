const viewer = document.querySelector('.photo-viewer');
const viewerImage = viewer.querySelector('img');
const caption = viewer.querySelector('.photo-caption');
document.querySelectorAll('.gallery-photo').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    viewerImage.src = link.href;
    viewerImage.alt = link.querySelector('img').alt;
    caption.textContent = viewerImage.alt;
    viewer.showModal();
  });
});
viewer.querySelector('.close-photo').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
