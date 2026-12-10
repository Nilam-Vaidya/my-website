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