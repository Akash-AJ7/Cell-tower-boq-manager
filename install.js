let installPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

function initializeInstallButton() {
  const installAppButton = document.getElementById("installAppButton");
  if (!installAppButton) return;

  const isInstalled = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  if (isInstalled) installAppButton.hidden = true;

  installAppButton.addEventListener("click", async () => {
    if (!installPrompt) {
      window.alert("Your browser has not offered an install prompt for this page. In Edge, open Settings and more > Apps > Install this site as an app. If that option is unavailable, update Edge and reload this HTTPS page.");
      return;
    }

    const prompt = installPrompt;
    installPrompt = null;
    try {
      await prompt.prompt();
      const result = await prompt.userChoice;
      if (result.outcome === "accepted") installAppButton.hidden = true;
    } catch (error) {
      console.error("Could not open the app installation prompt:", error);
      window.alert("The install prompt could not be opened. Use your browser menu to install this site as an app.");
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeInstallButton, { once: true });
} else {
  initializeInstallButton();
}

window.addEventListener("appinstalled", () => {
  const installAppButton = document.getElementById("installAppButton");
  if (installAppButton) installAppButton.hidden = true;
});

if ("serviceWorker" in navigator && window.isSecureContext) {
  navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.error("Could not register the app service worker:", error);
  });
}
