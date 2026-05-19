// Progressive enhancement for the contact form — falls back to a
// regular HTML POST if this script never loads. Also fills in the
// current year in the footer.

(function () {
  'use strict';

  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var forms = document.querySelectorAll('form[data-caddi-form]');
  Array.prototype.forEach.call(forms, function (form) {
    var status = form.querySelector('.contact-form__status');
    var button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (button) button.disabled = true;
      if (status) status.textContent = 'Sending…';

      var data = new FormData(form);

      fetch(form.action, { method: 'POST', body: data })
        .then(function (res) {
          if (!res.ok) throw new Error('status ' + res.status);
          if (status) status.textContent = "Thanks — we'll be in touch shortly.";
          form.reset();
        })
        .catch(function (err) {
          if (status) {
            status.textContent =
              "Couldn't send: " + (err && err.message ? err.message : 'network error');
          }
        })
        .finally(function () {
          if (button) button.disabled = false;
        });
    });
  });
})();
