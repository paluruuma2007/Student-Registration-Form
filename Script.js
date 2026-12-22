const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

const getValue = id =>
  document.getElementById(id).value.trim();

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = getValue("name");
  const email = getValue("email");
  const phone = getValue("phone");
  const age = Number(getValue("age"));
  const gender = getValue("gender");
  const course = getValue("course");

  if (name.length < 2) {
    showMessage("Enter a valid full name.", "error");
    return;
  }

  if (!email || !gender || !course) {
    showMessage("Complete all required fields.", "error");
    return;
  }

  const phoneDigits = phone.replace(/\D/g, "");

  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    showMessage("Enter a valid phone number.", "error");
    return;
  }

  if (!Number.isInteger(age) || age < 10 || age > 100) {
    showMessage("Enter an age between 10 and 100.", "error");
    return;
  }

  showMessage(
    `Form completed for ${name}. Course: ${course}.`,
    "success"
  );

  form.reset();
});

form.addEventListener("input", function () {
  message.textContent = "";
  message.className = "";
});