(function (window) {
  "use strict";

  function safeNumber(value, fallback) {
    if (typeof value === "number") {
      return Number.isFinite(value) ? value : fallback || 0;
    }

    var cleaned = String(value || "").replace(/[$,%\s,]/g, "");
    var parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : fallback || 0;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(safeNumber(value));
  }

  function formatPercent(value, digits) {
    return safeNumber(value).toFixed(digits == null ? 1 : digits) + "%";
  }

  function formatGram(value, digits) {
    return safeNumber(value).toFixed(digits == null ? 2 : digits) + "g";
  }

  function formatMg(value, digits) {
    return safeNumber(value).toFixed(digits == null ? 0 : digits) + "mg";
  }

  function formatNumber(value, digits) {
    return safeNumber(value).toFixed(digits == null ? 2 : digits);
  }

  function setText(id, value) {
    var element = document.getElementById(id);
    if (element) {
      element.textContent = value;
    }
  }

  function getInputNumber(id, fallback) {
    var element = document.getElementById(id);
    return safeNumber(element ? element.value : "", fallback);
  }

  function collectResults(container) {
    if (!container) {
      return "";
    }

    return Array.prototype.map.call(container.querySelectorAll("[data-copy-row]"), function (row) {
      var label = row.querySelector("[data-label]");
      var value = row.querySelector("[data-value]");
      return (label ? label.textContent : "").trim() + ": " + (value ? value.textContent : "").trim();
    }).join("\n");
  }

  function copyText(text, button) {
    if (!text) {
      return;
    }

    function markCopied() {
      if (!button) {
        return;
      }

      var original = button.textContent;
      button.textContent = "Copied";
      window.setTimeout(function () {
        button.textContent = original;
      }, 1400);
    }

    function fallbackCopy() {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.className = "sr-only";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      markCopied();
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(fallbackCopy);
      return;
    }

    fallbackCopy();
  }

  window.CalcUtils = {
    safeNumber: safeNumber,
    clamp: clamp,
    formatCurrency: formatCurrency,
    formatPercent: formatPercent,
    formatGram: formatGram,
    formatMg: formatMg,
    formatNumber: formatNumber,
    setText: setText,
    getInputNumber: getInputNumber,
    collectResults: collectResults,
    copyText: copyText
  };
})(window);
