// Opens and closes the custom order pop-up form
const dialog = document.getElementById('request-dialog');
const openButton = document.getElementById('open-request');
const closeButton = document.getElementById('close-request');

openButton.addEventListener('click', () => dialog.showModal());
closeButton.addEventListener('click', () => dialog.close());

// Clicking the dark area outside the form also closes it
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});


// Open Return & Refund Policy Popup

function openPolicy() {
    document.getElementById("policyPopup").style.display = "flex";
}

// Close Popup

function closePolicy() {
    document.getElementById("policyPopup").style.display = "none";
}

// Close when clicking outside the popup

document.getElementById("policyPopup").addEventListener("click", function(event) {
    if (event.target === this) {
        closePolicy();
    }
});

// Photo galleries: adds arrows and dots when a product has more than one photo
document.querySelectorAll('.gallery').forEach((gallery) => {
  const track = gallery.querySelector('.gallery-track');
  const photos = track.querySelectorAll('img');
  if (photos.length < 2) return;

  const makeButton = (label, symbol, className, direction) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-arrow ' + className;
    button.setAttribute('aria-label', label);
    button.textContent = symbol;
    button.addEventListener('click', () => {
      track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
    });
    gallery.appendChild(button);
  };
  makeButton('Previous photo', '\u2039', 'gallery-prev', -1);
  makeButton('Next photo', '\u203A', 'gallery-next', 1);

  const dotsBox = document.createElement('div');
  dotsBox.className = 'gallery-dots';
  const dots = Array.from(photos).map(() => {
    const dot = document.createElement('span');
    dot.className = 'gallery-dot';
    dotsBox.appendChild(dot);
    return dot;
  });
  gallery.appendChild(dotsBox);

  const update = () => {
    const index = Math.round(track.scrollLeft / track.clientWidth);
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  };
  track.addEventListener('scroll', update);
  update();
});