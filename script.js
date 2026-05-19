const form = document.querySelector("#hiringForm");
const message = document.querySelector("#formMessage");

const requiredFileLabels = {
  copiaCedula: "copia de cédula",
  cv: "hoja de vida"
};

function clearInvalidState() {
  form.querySelectorAll(".invalid").forEach((field) => field.classList.remove("invalid"));
}

function markInvalid(field) {
  field.classList.add("invalid");
}

function getMissingFields() {
  const missing = [];

  form.querySelectorAll("[required]").forEach((field) => {
    if (field.type === "checkbox" && !field.checked) {
      markInvalid(field.closest("label"));
      missing.push("consentimiento");
      return;
    }

    if (field.type === "file" && field.files.length === 0) {
      markInvalid(field);
      missing.push(requiredFileLabels[field.name] || "archivo requerido");
      return;
    }

    if (field.type !== "checkbox" && field.type !== "file" && !field.value.trim()) {
      markInvalid(field);
      missing.push(field.closest("label")?.firstChild?.textContent?.trim() || "campo requerido");
    }
  });

  return missing;
}

form.addEventListener("input", (event) => {
  event.target.classList.remove("invalid");
  message.textContent = "";
  message.className = "form-message";
});

form.addEventListener("change", (event) => {
  event.target.classList.remove("invalid");
  message.textContent = "";
  message.className = "form-message";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearInvalidState();

  if (!form.checkValidity()) {
    const missing = getMissingFields();
    message.textContent = `Revise los campos obligatorios: ${[...new Set(missing)].slice(0, 5).join(", ")}.`;
    message.className = "form-message error";
    form.querySelector(".invalid, :invalid")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const data = new FormData(form);
  const candidateName = data.get("nombres");
  const role = data.get("cargo");

  message.textContent = `Postulación registrada para ${candidateName} en el cargo de ${role}. Revise los archivos antes de entregar o conectar este formulario a su sistema.`;
  message.className = "form-message success";
  form.scrollIntoView({ behavior: "smooth", block: "start" });
});

form.addEventListener("reset", () => {
  clearInvalidState();
  message.textContent = "";
  message.className = "form-message";
});
