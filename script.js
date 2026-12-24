function showFormMessage(event) {
  event.preventDefault();
  event.target.reset();

  document.getElementById("formMessage").textContent =
    "Thanks! This practice message was submitted.";
}
