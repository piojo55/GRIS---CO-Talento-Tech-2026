function setFieldError(field, message) {
  const group = field.closest(".form-group");
  const error = group.querySelector(".error-message");

  group.classList.toggle("invalid", Boolean(message));
  error.textContent = message;
}

function validateContactForm() {
  const name = contactForm.elements.name;
  const email = contactForm.elements.email;
  const message = contactForm.elements.message;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let isValid = true;

  setFieldError(name, "");
  setFieldError(email, "");
  setFieldError(message, "");

  if (name.value.trim().length < 2) {
    setFieldError(name, "Ingresa un nombre de al menos 2 caracteres.");
    isValid = false;
  }

  if (!emailPattern.test(email.value.trim())) {
    setFieldError(email, "Ingresa un correo electronico valido.");
    isValid = false;
  }

  if (message.value.trim().length < 10) {
    setFieldError(message, "El mensaje debe tener al menos 10 caracteres.");
    isValid = false;
  }

  return isValid;
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    if (!validateContactForm()) {
      event.preventDefault();
      formStatus.textContent = "Revisa los campos marcados antes de enviar.";
      return;
    }

    formStatus.textContent = "Formulario listo para enviar.";
  });
}
