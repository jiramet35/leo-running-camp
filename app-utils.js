// Shared UI Toast & PWA registration utility
(function () {
  function ensureToastContainer() {
    let container = document.getElementById("leoToastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "leoToastContainer";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    return container;
  }

  window.showToast = function (message, type = "info", duration = 3200) {
    const container = ensureToastContainer();
    const icons = {
      success: "✅",
      error: "❌",
      warning: "⚠️",
      info: "💙"
    };
    const toast = document.createElement("div");
    toast.className = `toast-item toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span class="toast-msg"></span>`;
    toast.querySelector(".toast-msg").textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 260);
    }, duration);
  };

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
