// background.js — Manifest V3 service worker.
//
// IMPORTANT: this file runs as a service worker. It is NOT a persistent
// background page. Two consequences that bite beginners:
//   1. Do NOT store state in module-level variables — the worker can be
//      shut down at any time and any state in memory will be lost.
//      Use chrome.storage.local or chrome.storage.session instead.
//   2. Register event listeners at the top level (synchronously), not
//      inside async callbacks. Listeners registered later may not survive
//      worker restarts.

// Seed defaults the first time the extension is installed.
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === "install") {
    const existing = await chrome.storage.local.get("phrases");
    if (!existing.phrases) {
      await chrome.storage.local.set({
        phrases: [
          { id: crypto.randomUUID(), label: "Quick greeting", text: "Hey — saw your post." },
          { id: crypto.randomUUID(), label: "Scope nudge", text: "Quick clarifier before I send a quote: " },
          { id: crypto.randomUUID(), label: "Loom intro", text: "Loom walkthrough: " },
        ],
      });
    }
  }
});
