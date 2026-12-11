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
  inquiry.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(inquiry);
    const topic = service.value ? service.selectedOptions[0].textContent : "";
    const subject = topic ? "BeWide project enquiry: " + topic : "BeWide project enquiry";
    const message = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      ...(topic ? ["Service: " + topic] : []),
      "",
      data.get("message"),
    ].join("\r\n");
    inquiry.querySelector('[role="status"]').textContent =
      "Your email app should open a draft. If it doesn’t, use the email address on this page.";
    window.location.href = recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
  });
  inquiry.hidden = false;
}
