"use strict";

const profiles = (() => {
  const prefix = "skd-cpns-2026-profile:";
  const sessionKey = prefix + "session";
  const saltKey = prefix + "device";
  const legacyOwnerKey = prefix + "legacy-owner";
  const toHex = (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  let active = null;
  try {
    const saved = sessionStorage.getItem(sessionKey);
    if (/^[a-f0-9]{64}$/.test(saved ?? "")) active = saved;
  } catch {
    // A profile can stay open for the lifetime of this page.
  }

  async function signIn(nik, birth, legacyKeys) {
    if (!globalThis.crypto?.subtle) throw new Error("Buka situs lewat HTTPS untuk masuk.");
    let device;
    try {
      device = localStorage.getItem(saltKey);
      if (!/^[a-f0-9]{32}$/.test(device ?? "")) {
        device = toHex(crypto.getRandomValues(new Uint8Array(16)));
        localStorage.setItem(saltKey, device);
      }
    } catch {
      throw new Error("Aktifkan penyimpanan browser untuk menggunakan profil latihan.");
    }
    const encoder = new TextEncoder();
    const input = await crypto.subtle.importKey("raw", encoder.encode(nik + "/" + birth), "PBKDF2", false, ["deriveBits"]);
    const hash = await crypto.subtle.deriveBits({
      name: "PBKDF2",
      salt: encoder.encode(device),
      iterations: 180000,
      hash: "SHA-256"
    }, input, 256);
    const id = toHex(new Uint8Array(hash));

    if (!localStorage.getItem(legacyOwnerKey) && legacyKeys.some((key) => localStorage.getItem(key))) {
      localStorage.setItem(legacyOwnerKey, id);
    }
    active = id;
    try {
      sessionStorage.setItem(sessionKey, id);
    } catch {
      // Progress still persists locally when the session store is disabled.
    }
  }

  function signOut() {
    active = null;
    try {
      sessionStorage.removeItem(sessionKey);
    } catch {
      // The in-memory session has already been cleared.
    }
  }

  function read(key) {
    if (!active) return null;
    const scoped = localStorage.getItem(prefix + active + ":" + key);
    if (scoped !== null) return scoped;
    return localStorage.getItem(legacyOwnerKey) === active ? localStorage.getItem(key) : null;
  }

  function write(key, value) {
    if (active) localStorage.setItem(prefix + active + ":" + key, value);
  }

  return { signedIn: () => Boolean(active), signIn, signOut, read, write };
})();
