(function () {
  'use strict';

  var EMAIL = 'mohammedfazil6652@gmail.com';

  document.getElementById('year').textContent = String(new Date().getFullYear());

  var copyButton = document.getElementById('copy-email');
  if (navigator.clipboard) {
    copyButton.hidden = false;
    copyButton.addEventListener('click', function () {
      navigator.clipboard.writeText(EMAIL)
        .then(function () { copyButton.textContent = 'Copied'; })
        .catch(function () { copyButton.textContent = 'Copy failed'; })
        .finally(function () {
          setTimeout(function () { copyButton.textContent = 'Copy'; }, 2000);
        });
    });
  }

  var form = document.getElementById('contact-form');
  var button = document.getElementById('form-submit');
  var statusLine = document.getElementById('form-status');

  function showStatus(message, isError) {
    statusLine.textContent = message;
    statusLine.classList.toggle('error', Boolean(isError));
  }

  // Without JavaScript the form still posts to Formspree normally.
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    button.disabled = true;
    showStatus('Sending…');

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (response) {
        if (!response.ok) { throw new Error('HTTP ' + response.status); }
        form.reset();
        showStatus('Thanks, your message has been sent.');
      })
      .catch(function () {
        showStatus('That did not go through. Please email me at ' + EMAIL + ' instead.', true);
      })
      .finally(function () { button.disabled = false; });
  });
})();
