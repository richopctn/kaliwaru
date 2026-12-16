/* Pembantu bersama untuk semua halaman generator. */
(function () {
  "use strict";

  var out = document.getElementById("script-out");
  var count = document.getElementById("line-count");
  var toastEl = document.getElementById("toast");

  window.toast = function (message, isError) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.toggle("error", !!isError);
    toastEl.classList.add("show");
    window.clearTimeout(toastEl._timer);
    toastEl._timer = window.setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2600);
  };

  window.setCode = function (text) {
    if (!out) return;
    out.textContent = String(text || "").replace(/\s+$/, "") + "\n";
    if (count) count.textContent = out.textContent.split("\n").length - 1 + " baris";
  };

  window.getCode = function () {
    return out ? out.textContent.trim() : "";
  };

  window.copyCode = function () {
    var text = window.getCode();
    if (!text) return window.toast("Belum ada script untuk disalin.", true);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        window.toast("Script disalin ke clipboard.");
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  };

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      window.toast("Script disalin ke clipboard.");
    } catch (e) {
      window.toast("Gagal menyalin. Pilih teks manual.", true);
    }
    document.body.removeChild(ta);
  }

  window.downloadCode = function (filename) {
    var text = window.getCode();
    if (!text) return window.toast("Belum ada script untuk diunduh.", true);
    var blob = new Blob([text + "\n"], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename || "script.rsc";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    window.toast("File script diunduh.");
  };

  window.clearCode = function () {
    window.setCode("");
    if (count) count.textContent = "0 baris";
  };

  /* Tandai menu yang sedang dibuka. */
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a[data-page]").forEach(function (link) {
    if (link.getAttribute("data-page") === here) link.classList.add("active");
  });
})();
