function showFormMessage(event) {
  event.preventDefault();
  event.target.reset();

  document.getElementById("formMessage").innerHTML =
    "Thanks! This practice message was submitted.";
}