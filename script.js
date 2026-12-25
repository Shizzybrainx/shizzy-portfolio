function showFormMessage(event) {
  event.preventDefault();
  const visitorName = event.target.elements.name.value.trim();
  event.target.reset();

  if (visitorName.toLowerCase() === "shizzy") {
  document.getElementById("formMessage").textContent =
    `Welcome back, ${visitorName}! This practice message was submitted.`;
} else {
  document.getElementById("formMessage").textContent =
    `Thanks, ${visitorName}! This practice message was submitted.`;
}
}
