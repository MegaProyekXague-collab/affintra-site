if ("serviceWorker" in navigator && window.isSecureContext && location.protocol === "https:") {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
