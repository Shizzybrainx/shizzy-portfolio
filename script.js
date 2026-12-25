function showFormMessage(event) {
  event.preventDefault();
  const visitorName = event.target.elements.name.value;
  event.target.reset();

  document.getElementById("formMessage").textContent =
  `Thanks, ${visitorName}! This practice message was submitted.`;
}
