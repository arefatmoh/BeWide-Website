const menu = document.querySelector(".mobile-nav:not(.home-mobile-nav)");
if (menu) {
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  menu.addEventListener("focusout", event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
}

const inquiry = document.querySelector(".inquiry");
if (inquiry) {
  const recipient = document.querySelector(".contact-section .email").href;
  const service = inquiry.elements.service;
  const requestedService = new URLSearchParams(window.location.search).get("service");
  if ([...service.options].some(option => option.value === requestedService)) {
    service.value = requestedService;
  }
  const status = inquiry.querySelector('[role="status"]');
  const button = inquiry.querySelector('[type="submit"]');

  async function send(data, topic, subject) {
    if (button.disabled) return;
    const label = button.textContent;
    button.disabled = true;
    button.textContent = "Sending…";
    status.textContent = "";
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: inquiry.dataset.formKey,
          subject,
          name: data.get("name"),
          email: data.get("email"),
          service: topic || "Not selected",
          message: data.get("message"),
          botcheck: data.has("botcheck"),
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Message not accepted");
      inquiry.reset();
      status.textContent = "Thank you! Your message has been sent.";
    } catch {
      status.textContent = "We couldn’t confirm that your message was sent. Please try again, or use the email address or phone number on this page.";
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  }

  inquiry.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(inquiry);
    const topic = service.value ? service.selectedOptions[0].textContent : "";
    const subject = topic ? "BeWide project enquiry: " + topic : "BeWide project enquiry";
    if (inquiry.dataset.formKey) {
      send(data, topic, subject);
      return;
    }
    const message = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      ...(topic ? ["Service: " + topic] : []),
      "",
      data.get("message"),
    ].join("\r\n");
    status.textContent =
      "Your email app should open a draft. If it doesn’t, use the email address on this page.";
    window.location.href = recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
  });
  inquiry.hidden = false;
}
