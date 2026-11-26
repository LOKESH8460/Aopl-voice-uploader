const APPS_SCRIPT_URL = "YOUR_APPS_SCRIPT_WEB_APP_URL";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// Jab background upload 100% complete ho jaye
self.addEventListener("backgroundfetchsuccess", (event) => {
  const bgFetch = event.registration;
  const rowId = bgFetch.id.split("__")[0]; // ID se rowId nikala

  event.waitUntil((async () => {
    const records = await bgFetch.matchAll();
    const response = await records[0].responseReady;
    const driveData = await response.json();

    // Apps Script ko batayein ki upload ho gaya
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        action: "complete",
        rowId: rowId,
        fileId: driveData.id
      })
    });

    await event.updateUI({ title: "Audio Saved to AppSheet!" });
  })());
});