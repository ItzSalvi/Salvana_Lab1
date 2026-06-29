/* =====================================================================
   Student Identity Cipher  ::  Caesar Cipher (terminal build)
   E = (X + N) % 26      D = (X - N) % 26
   Letters A-Z / a-z shift and wrap; digits & symbols are untouched.
   No eval, no innerHTML — output written with textContent / .value only.
   ===================================================================== */

"use strict";

const el = (id) => document.getElementById(id);

/* ---- core cipher ---------------------------------------------------- */

// Shift a single character by n (n may be negative for decryption).
function shiftChar(ch, n) {
  const code = ch.charCodeAt(0);
  if (code >= 65 && code <= 90) {           // A-Z
    return String.fromCharCode(((code - 65 + n) % 26 + 26) % 26 + 65);
  }
  if (code >= 97 && code <= 122) {          // a-z
    return String.fromCharCode(((code - 97 + n) % 26 + 26) % 26 + 97);
  }
  return ch;                                // numbers, spaces, symbols
}
  
function caesar(text, n) {
  let result = "";
  for (const ch of text) result += shiftChar(ch, n);
  return result;
}

/* ---- identity plaintext -------------------------------------------- */

function buildCombined() {
  const name   = el("fullName").value.trim();
  const year   = el("yearLevel").value.trim();
  const course = el("course").value.trim();
  return `${name} | ${year} | ${course}`;     // FULL NAME | YEAR | COURSE
}

function syncInput() {
  el("inputText").value = buildCombined();
  clearError();
}

/* ---- validation ----------------------------------------------------- */

function fieldError() {
  if (!el("fullName").value.trim())  return "Full name is required.";
  if (!el("yearLevel").value.trim()) return "Year level is required.";
  if (!el("course").value.trim())    return "Course is required.";
  return null;
}

function readKey() {
  const raw = el("keyN").value.trim();
  if (raw === "") return { ok: false, msg: "Enter a key (N) from 1 to 25." };
  const n = Number(raw);
  if (!Number.isInteger(n)) return { ok: false, msg: "Key (N) must be a whole number." };
  if (n < 1 || n > 25)      return { ok: false, msg: "Key (N) must be between 1 and 25." };
  return { ok: true, n };
}

function showError(msg) { el("errorMsg").textContent = msg; }
function clearError()    { el("errorMsg").textContent = ""; }

/* ---- actions -------------------------------------------------------- */

function process(mode) {
  clearError();

  const fe = fieldError();
  if (fe) { showError(fe); return; }

  const key = readKey();
  if (!key.ok) { showError(key.msg); return; }

  const text  = el("inputText").value;
  const shift = mode === "encrypt" ? key.n : -key.n;
  el("output").value = caesar(text, shift);
}

function loadOutputToInput() {
  const out = el("output").value;
  if (!out) { showError("Nothing in output to move yet."); return; }
  el("inputText").value = out;
  el("output").value = "";
  clearError();
}

function clearAll() {
  ["fullName", "yearLevel", "course", "keyN", "inputText", "output"].forEach(
    (id) => (el(id).value = "")
  );
  clearError();
  el("fullName").focus();
}

/* ---- wiring --------------------------------------------------------- */

["fullName", "yearLevel", "course"].forEach((id) =>
  el(id).addEventListener("input", syncInput)
);

el("encryptBtn").addEventListener("click", () => process("encrypt"));
el("decryptBtn").addEventListener("click", () => process("decrypt"));
el("swapBtn").addEventListener("click", loadOutputToInput);
el("clearBtn").addEventListener("click", clearAll);

syncInput(); // start with an empty " |  | " template so the layout is visible
