(function (window, document) {
  "use strict";

  var utils = window.CalcUtils;
  var calculators = window.Calculators;

  function init() {
    var page = document.body.getAttribute("data-page");

    if (page === "bulk") {
      initBulk();
    }

    if (page === "ipr") {
      initIpr();
    }

    if (page === "margin") {
      initMargin();
    }

    if (page === "edibles") {
      initEdibles();
    }

    if (page === "units") {
      initUnits();
    }

    if (page === "spend") {
      initSpend();
    }

    if (page === "dab") {
      initDab();
    }

    if (page === "rating") {
      initRating();
    }
  }

  function initBulk() {
    var form = document.getElementById("bulk-form");
    var sourceWeight = document.getElementById("source-weight");
    var customField = document.getElementById("custom-grams-field");
    var copyButton = document.getElementById("copy-results");
    var resetButton = document.getElementById("reset-results");

    function currentSourceGrams() {
      if (sourceWeight.value === "custom") {
        return utils.getInputNumber("custom-grams");
      }

      return utils.safeNumber(sourceWeight.value);
    }

    function updateCustomVisibility() {
      var isCustom = sourceWeight.value === "custom";
      customField.hidden = !isCustom;
      document.getElementById("custom-grams").disabled = !isCustom;
    }

    function render() {
      updateCustomVisibility();

      var result = calculators.calcBulk({
        wholesale: utils.getInputNumber("wholesale-price"),
        sourceGrams: currentSourceGrams(),
        retailEighth: utils.getInputNumber("retail-eighth-price"),
        shrink: utils.getInputNumber("shrink-percent")
      });

      utils.setText("bulk-cost-per-gram", utils.formatCurrency(result.costPerGram));
      utils.setText("bulk-cost-per-eighth", utils.formatCurrency(result.costPerEighth));
      utils.setText("bulk-cost-per-quarter", utils.formatCurrency(result.costPerQuarter));
      utils.setText("bulk-cost-per-half", utils.formatCurrency(result.costPerHalf));
      utils.setText("bulk-cost-per-ounce", utils.formatCurrency(result.costPerOunce));
      utils.setText("bulk-eighths", utils.formatNumber(result.eighths, 1));
      utils.setText("bulk-revenue", utils.formatCurrency(result.grossRevenue));
      utils.setText("bulk-profit", utils.formatCurrency(result.grossProfit));
      utils.setText("bulk-margin", utils.formatPercent(result.grossMargin, 1));
      utils.setText("bulk-markup", utils.formatPercent(result.markup, 1));

      var rating = document.getElementById("bulk-rating");
      rating.textContent = result.rating.text;
      rating.className = "rating" + (result.rating.tone === "warn" ? " warn" : "") + (result.rating.tone === "danger" ? " danger" : "");
    }

    form.addEventListener("input", render);
    form.addEventListener("change", render);
    resetButton.addEventListener("click", function () {
      form.reset();
      render();
    });
    copyButton.addEventListener("click", function () {
      utils.copyText(utils.collectResults(document.getElementById("bulk-results")), copyButton);
    });

    render();
  }

  function initIpr() {
    var form = document.getElementById("ipr-form");
    var copyButton = document.getElementById("copy-results");
    var resetButton = document.getElementById("reset-results");

    function render() {
      var result = calculators.calcIpr({
        flowerWeight: utils.getInputNumber("flower-weight"),
        flowerThc: utils.getInputNumber("flower-thc"),
        concentrateWeight: utils.getInputNumber("concentrate-weight"),
        concentrateThc: utils.getInputNumber("concentrate-thc"),
        rollCount: utils.getInputNumber("roll-count"),
        loss: utils.getInputNumber("loss-percent")
      });

      utils.setText("ipr-flower-thc", utils.formatMg(result.flowerThcMg, 0));
      utils.setText("ipr-concentrate-thc", utils.formatMg(result.concentrateThcMg, 0));
      utils.setText("ipr-total-thc", utils.formatMg(result.totalThcMg, 0));
      utils.setText("ipr-per-roll", utils.formatMg(result.mgPerRoll, 1));
      utils.setText("ipr-blend-weight", utils.formatGram(result.totalBlendWeight, 2));
      utils.setText("ipr-final-percent", utils.formatPercent(result.finalThcPercent, 1));
      utils.setText("ipr-mg-per-gram", utils.formatMg(result.mgPerGram, 1));
    }

    form.addEventListener("input", render);
    resetButton.addEventListener("click", function () {
      form.reset();
      render();
    });
    copyButton.addEventListener("click", function () {
      utils.copyText(utils.collectResults(document.getElementById("ipr-results")), copyButton);
    });

    render();
  }

  function initMargin() {
    var form = document.getElementById("margin-form");
    var copyButton = document.getElementById("copy-results");
    var resetButton = document.getElementById("reset-results");

    function render() {
      var result = calculators.calcMargin({
        cost: utils.getInputNumber("margin-cost"),
        retailPrice: utils.getInputNumber("margin-retail-price"),
        quantity: utils.getInputNumber("margin-quantity")
      });

      utils.setText("margin-profit-unit", utils.formatCurrency(result.profitPerUnit));
      utils.setText("margin-total-profit", utils.formatCurrency(result.totalProfit));
      utils.setText("margin-gross-margin", utils.formatPercent(result.grossMargin, 1));
      utils.setText("margin-markup", utils.formatPercent(result.markup, 1));
    }

    form.addEventListener("input", render);
    resetButton.addEventListener("click", function () {
      form.reset();
      render();
    });
    copyButton.addEventListener("click", function () {
      utils.copyText(utils.collectResults(document.getElementById("margin-results")), copyButton);
    });

    render();
  }

  function initEdibles() {
    var form = document.getElementById("edibles-form");
    var copyButton = document.getElementById("copy-results");
    var resetButton = document.getElementById("reset-results");

    function render() {
      var result = calculators.calcEdibles({
        totalThcMg: utils.getInputNumber("edibles-total-thc"),
        servings: utils.getInputNumber("edibles-servings"),
        targetMg: utils.getInputNumber("edibles-target")
      });
      var note = document.getElementById("edibles-note");

      utils.setText("edibles-mg-serving", utils.formatMg(result.mgPerServing, 1));
      utils.setText("edibles-servings-target", utils.formatNumber(result.servingsAtTarget, 1));
      note.textContent = result.note.text;
      note.className = "rating" + (result.note.tone === "warn" ? " warn" : "") + (result.note.tone === "danger" ? " danger" : "");
    }

    form.addEventListener("input", render);
    resetButton.addEventListener("click", function () {
      form.reset();
      render();
    });
    copyButton.addEventListener("click", function () {
      utils.copyText(utils.collectResults(document.getElementById("edibles-results")), copyButton);
    });

    render();
  }

  function initUnits() {
    var form = document.getElementById("units-form");
    var copyButton = document.getElementById("copy-results");
    var resetButton = document.getElementById("reset-results");

    function render() {
      var result = calculators.calcUnits({
        grams: utils.getInputNumber("units-grams")
      });

      utils.setText("units-eighths", utils.formatNumber(result.eighths, 3));
      utils.setText("units-quarters", utils.formatNumber(result.quarters, 3));
      utils.setText("units-halves", utils.formatNumber(result.halfOunces, 3));
      utils.setText("units-ounces", utils.formatNumber(result.ounces, 3));
      utils.setText("units-pounds-448", utils.formatNumber(result.pounds448, 4));
      utils.setText("units-pounds-avoir", utils.formatNumber(result.poundsAvoirdupois, 4));
      utils.setText("units-pounds-454", utils.formatNumber(result.pounds454, 4));
    }

    form.addEventListener("input", render);
    resetButton.addEventListener("click", function () {
      form.reset();
      render();
    });
    copyButton.addEventListener("click", function () {
      utils.copyText(utils.collectResults(document.getElementById("units-results")), copyButton);
    });

    render();
  }

  function setRatingClass(element, tone) {
    element.className = "rating" + (tone === "warn" ? " warn" : "") + (tone === "danger" ? " danger" : "");
  }

  function initSpend() {
    var form = document.getElementById("spend-form");
    var copyButton = document.getElementById("copy-results");
    var resetButton = document.getElementById("reset-results");

    function render() {
      var result = calculators.calcSpend({
        amount: utils.getInputNumber("spend-amount"),
        frequency: document.getElementById("spend-frequency").value,
        gramsPerPurchase: utils.getInputNumber("spend-grams"),
        purchaseFrequency: document.getElementById("purchase-frequency").value
      });
      var note = document.getElementById("spend-note");

      utils.setText("spend-daily", utils.formatCurrency(result.dailySpend));
      utils.setText("spend-weekly", utils.formatCurrency(result.weeklySpend));
      utils.setText("spend-monthly", utils.formatCurrency(result.monthlySpend));
      utils.setText("spend-yearly", utils.formatCurrency(result.yearlySpend));
      utils.setText("spend-grams-year", result.gramsPerYear > 0 ? utils.formatGram(result.gramsPerYear, 1) : "Add grams inputs");
      utils.setText("spend-cost-gram", result.gramsPerYear > 0 ? utils.formatCurrency(result.costPerGram) : "Add grams inputs");
      note.textContent = result.note.text;
      setRatingClass(note, result.note.tone);
    }

    form.addEventListener("input", render);
    form.addEventListener("change", render);
    resetButton.addEventListener("click", function () {
      form.reset();
      render();
    });
    copyButton.addEventListener("click", function () {
      utils.copyText(utils.collectResults(document.getElementById("spend-results")), copyButton);
    });

    render();
  }

  function initDab() {
    var form = document.getElementById("dab-form");
    var copyButton = document.getElementById("copy-results");
    var resetButton = document.getElementById("reset-results");

    function render() {
      var result = calculators.calcDab({
        concentrateWeight: utils.getInputNumber("dab-weight"),
        thcPercent: utils.getInputNumber("dab-thc"),
        dabCount: utils.getInputNumber("dab-count"),
        loss: utils.getInputNumber("dab-loss")
      });
      var note = document.getElementById("dab-note");

      utils.setText("dab-before-loss", utils.formatMg(result.totalBeforeLoss, 1));
      utils.setText("dab-after-loss", utils.formatMg(result.totalAfterLoss, 1));
      utils.setText("dab-per-dab", utils.formatMg(result.mgPerDab, 1));
      utils.setText("dab-grams-dab", utils.formatGram(result.gramsPerDab, 3));
      note.textContent = result.note.text;
      setRatingClass(note, result.note.tone);
    }

    form.addEventListener("input", render);
    resetButton.addEventListener("click", function () {
      form.reset();
      render();
    });
    copyButton.addEventListener("click", function () {
      utils.copyText(utils.collectResults(document.getElementById("dab-results")), copyButton);
    });

    render();
  }

  function initRating() {
    var form = document.getElementById("rating-form");
    var copyButton = document.getElementById("copy-results");
    var resetButton = document.getElementById("reset-results");

    function render() {
      var result = calculators.calcRating({
        price: utils.getInputNumber("rating-price"),
        potency: utils.getInputNumber("rating-potency"),
        terpenes: utils.getInputNumber("rating-terpenes"),
        freshness: utils.getInputNumber("rating-freshness"),
        bagAppeal: utils.getInputNumber("rating-bag-appeal"),
        effects: utils.getInputNumber("rating-effects"),
        rebuy: utils.getInputNumber("rating-rebuy")
      });
      var grade = document.getElementById("rating-grade");

      utils.setText("rating-score", utils.formatNumber(result.score, 1) + "/100");
      grade.textContent = result.grade.text;
      setRatingClass(grade, result.grade.tone);
      utils.setText("rating-explanation", "Strongest: " + result.strongest.label + " (" + utils.formatNumber(result.strongest.score, 1) + "/10). Weakest: " + result.weakest.label + " (" + utils.formatNumber(result.weakest.score, 1) + "/10).");
    }

    form.addEventListener("input", render);
    resetButton.addEventListener("click", function () {
      form.reset();
      render();
    });
    copyButton.addEventListener("click", function () {
      utils.copyText(utils.collectResults(document.getElementById("rating-results")), copyButton);
    });

    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})(window, document);
