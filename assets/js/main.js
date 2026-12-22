// Redpoint360 – kleine Helpers
(function () {
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Kontaktformular: oeffnet das E-Mail-Programm mit vorausgefuellter Nachricht
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var mail = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      var subject = encodeURIComponent("Anfrage ueber redpoint360.com" + (name ? " – " + name : ""));
      var body = encodeURIComponent((msg || "(Keine Nachricht)") + "\n\n—\nName: " + name + "\nE-Mail: " + mail);
      window.location.href = "mailto:office@redpoint360.com?subject=" + subject + "&body=" + body;
      var note = document.getElementById("form-note");
      if (note) note.textContent = "Ihr E-Mail-Programm sollte sich geoeffnet haben. Falls nicht: office@redpoint360.com";
    });
  }
})();
