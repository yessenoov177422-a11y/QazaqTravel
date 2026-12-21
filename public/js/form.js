const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  try {
    const response = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const answer = await response.json();
    if (!response.ok) {
      formStatus.textContent = answer.error;
      return;
    }
    formStatus.textContent = "Message sent. Thank you!";
    form.reset();
  } catch (error) {
    formStatus.textContent = "The server does not answer. Please try again.";
  }
});
