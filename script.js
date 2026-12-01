// Navigation remains visible at every screen size without JavaScript.
// A disconnected draft form cannot submit, and never reports success.
const inquiryForm = document.querySelector('#inquiry-form');
if (inquiryForm?.dataset.enabled !== 'true') {
  inquiryForm?.addEventListener('submit', event => event.preventDefault());
}
