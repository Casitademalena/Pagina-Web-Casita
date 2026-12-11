(() => {
  const params = new URLSearchParams(window.location.search);
  const estado = params.get("estado");
  const alertEl = document.getElementById("form-alert");
  if (!alertEl || !estado) return;

  const messages = {
    ok: { type: "ok", text: "¡Mensaje enviado! Te responderemos pronto." },
    faltan: { type: "err", text: "Por favor completa todos los campos obligatorios." },
    email: { type: "err", text: "Revisa el correo electrónico: no parece válido." },
    largo: { type: "err", text: "Algunos campos son demasiado largos. Intenta acortar el mensaje." },
    error: { type: "err", text: "No pudimos enviar el mensaje ahora. Escríbenos por WhatsApp al 318 920 5448." },
    metodo: { type: "err", text: "Usa el formulario para enviar tu mensaje." },
  };

  const msg = messages[estado];
  if (!msg) return;

  alertEl.hidden = false;
  alertEl.className = "form-alert " + msg.type;
  alertEl.textContent = msg.text;

  if (estado === "ok") {
    const form = document.querySelector(".contact-form");
    if (form) form.reset();
  }

  history.replaceState({}, "", "contacto.html");
})();