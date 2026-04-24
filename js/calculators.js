(function (window) {
  "use strict";

  var utils = window.CalcUtils;

  function calcBulk(values) {
    var wholesale = utils.safeNumber(values.wholesale);
    var sourceGrams = utils.safeNumber(values.sourceGrams);
    var retailEighth = utils.safeNumber(values.retailEighth);
    var shrink = utils.clamp(utils.safeNumber(values.shrink), 0, 100);
    var sellableGrams = sourceGrams * (1 - shrink / 100);
    var costPerGram = sellableGrams > 0 ? wholesale / sellableGrams : 0;
    var eighths = sellableGrams > 0 ? sellableGrams / 3.5 : 0;
    var grossRevenue = retailEighth * eighths;
    var grossProfit = grossRevenue - wholesale;
    var grossMargin = grossRevenue > 0 ? grossProfit / grossRevenue * 100 : 0;
    var markup = wholesale > 0 ? grossProfit / wholesale * 100 : 0;

    return {
      costPerGram: costPerGram,
      costPerEighth: costPerGram * 3.5,
      costPerQuarter: costPerGram * 7,
      costPerHalf: costPerGram * 14,
      costPerOunce: costPerGram * 28,
      eighths: eighths,
      grossRevenue: grossRevenue,
      grossProfit: grossProfit,
      grossMargin: grossMargin,
      markup: markup,
      rating: rateMargin(grossMargin)
    };
  }

  function rateMargin(margin) {
    if (margin >= 65) {
      return { text: "Excellent buy", tone: "good" };
    }
    if (margin >= 55) {
      return { text: "Strong buy", tone: "good" };
    }
    if (margin >= 45) {
      return { text: "Workable buy", tone: "warn" };
    }
    if (margin >= 35) {
      return { text: "Thin margin", tone: "warn" };
    }
    if (margin > 0) {
      return { text: "Pass or renegotiate", tone: "danger" };
    }
    return { text: "Add pricing inputs", tone: "warn" };
  }

  function calcIpr(values) {
    var flowerWeight = utils.safeNumber(values.flowerWeight);
    var flowerThc = utils.safeNumber(values.flowerThc);
    var concentrateWeight = utils.safeNumber(values.concentrateWeight);
    var concentrateThc = utils.safeNumber(values.concentrateThc);
    var rollCount = Math.max(0, utils.safeNumber(values.rollCount));
    var loss = utils.clamp(utils.safeNumber(values.loss), 0, 100);
    var retention = 1 - loss / 100;
    var flowerThcMg = flowerWeight * flowerThc * 10;
    var concentrateThcMg = concentrateWeight * concentrateThc * 10;
    var totalThcMg = (flowerThcMg + concentrateThcMg) * retention;
    var totalBlendWeight = (flowerWeight + concentrateWeight) * retention;
    var mgPerRoll = rollCount > 0 ? totalThcMg / rollCount : 0;
    var mgPerGram = totalBlendWeight > 0 ? totalThcMg / totalBlendWeight : 0;
    var finalThcPercent = mgPerGram / 10;

    return {
      flowerThcMg: flowerThcMg,
      concentrateThcMg: concentrateThcMg,
      totalThcMg: totalThcMg,
      mgPerRoll: mgPerRoll,
      totalBlendWeight: totalBlendWeight,
      finalThcPercent: finalThcPercent,
      mgPerGram: mgPerGram
    };
  }

  function calcMargin(values) {
    var cost = utils.safeNumber(values.cost);
    var retailPrice = utils.safeNumber(values.retailPrice);
    var quantity = Math.max(0, utils.safeNumber(values.quantity));
    var profitPerUnit = retailPrice - cost;
    var totalProfit = profitPerUnit * quantity;
    var grossMargin = retailPrice > 0 ? profitPerUnit / retailPrice * 100 : 0;
    var markup = cost > 0 ? profitPerUnit / cost * 100 : 0;

    return {
      profitPerUnit: profitPerUnit,
      totalProfit: totalProfit,
      grossMargin: grossMargin,
      markup: markup
    };
  }

  function calcEdibles(values) {
    var totalThcMg = utils.safeNumber(values.totalThcMg);
    var servings = Math.max(0, utils.safeNumber(values.servings));
    var targetMg = utils.safeNumber(values.targetMg);
    var mgPerServing = servings > 0 ? totalThcMg / servings : 0;
    var servingsAtTarget = targetMg > 0 ? totalThcMg / targetMg : 0;

    return {
      mgPerServing: mgPerServing,
      servingsAtTarget: servingsAtTarget,
      note: edibleTargetNote(mgPerServing, targetMg)
    };
  }

  function edibleTargetNote(mgPerServing, targetMg) {
    if (targetMg <= 0) {
      return { text: "Add target mg", tone: "warn" };
    }

    var difference = mgPerServing - targetMg;
    if (Math.abs(difference) < 0.05) {
      return { text: "On target", tone: "good" };
    }

    if (difference > 0) {
      return { text: utils.formatMg(difference, 1) + " over target", tone: "warn" };
    }

    return { text: utils.formatMg(Math.abs(difference), 1) + " under target", tone: "danger" };
  }

  function calcUnits(values) {
    var grams = Math.max(0, utils.safeNumber(values.grams));

    return {
      eighths: grams / 3.5,
      quarters: grams / 7,
      halfOunces: grams / 14,
      ounces: grams / 28,
      pounds448: grams / 448,
      poundsAvoirdupois: grams / 453.59237,
      pounds454: grams / 454
    };
  }

  function dailyFromFrequency(amount, frequency) {
    var value = utils.safeNumber(amount);

    if (frequency === "weekly") {
      return value * 52 / 365;
    }
    if (frequency === "biweekly") {
      return value * 26 / 365;
    }
    if (frequency === "monthly") {
      return value * 12 / 365;
    }
    if (frequency === "yearly") {
      return value / 365;
    }

    return value;
  }

  function calcSpend(values) {
    var dailySpend = dailyFromFrequency(values.amount, values.frequency);
    var yearlySpend = dailySpend * 365;
    var weeklySpend = yearlySpend / 52;
    var monthlySpend = yearlySpend / 12;
    var gramsDaily = dailyFromFrequency(values.gramsPerPurchase, values.purchaseFrequency);
    var gramsPerYear = gramsDaily * 365;
    var costPerGram = gramsPerYear > 0 ? yearlySpend / gramsPerYear : 0;

    return {
      dailySpend: dailySpend,
      weeklySpend: weeklySpend,
      monthlySpend: monthlySpend,
      yearlySpend: yearlySpend,
      gramsPerYear: gramsPerYear,
      costPerGram: costPerGram,
      note: spendNote(yearlySpend)
    };
  }

  function spendNote(yearlySpend) {
    if (yearlySpend < 500) {
      return { text: "Light use / low spend", tone: "good" };
    }
    if (yearlySpend < 2000) {
      return { text: "Moderate yearly spend", tone: "good" };
    }
    if (yearlySpend < 5000) {
      return { text: "Heavy yearly spend", tone: "warn" };
    }
    return { text: "Financial jump scare detected", tone: "danger" };
  }

  function calcDab(values) {
    var concentrateWeight = Math.max(0, utils.safeNumber(values.concentrateWeight));
    var thcPercent = utils.clamp(utils.safeNumber(values.thcPercent), 0, 100);
    var dabCount = Math.max(0, utils.safeNumber(values.dabCount));
    var loss = utils.clamp(utils.safeNumber(values.loss), 0, 100);
    var totalBeforeLoss = concentrateWeight * 1000 * (thcPercent / 100);
    var totalAfterLoss = totalBeforeLoss * (1 - loss / 100);
    var mgPerDab = dabCount > 0 ? totalAfterLoss / dabCount : 0;
    var gramsPerDab = dabCount > 0 ? concentrateWeight / dabCount : 0;

    return {
      totalBeforeLoss: totalBeforeLoss,
      totalAfterLoss: totalAfterLoss,
      mgPerDab: mgPerDab,
      gramsPerDab: gramsPerDab,
      note: dabNote(mgPerDab)
    };
  }

  function dabNote(mgPerDab) {
    if (mgPerDab < 25) {
      return { text: "Light dab", tone: "good" };
    }
    if (mgPerDab < 75) {
      return { text: "Moderate dab", tone: "good" };
    }
    if (mgPerDab < 150) {
      return { text: "Strong dab", tone: "warn" };
    }
    return { text: "Heroic dab, respect the rig", tone: "danger" };
  }

  function calcRating(values) {
    var categories = [
      { key: "price", label: "Price", score: ratingInput(values.price), weight: 0.15 },
      { key: "potency", label: "Potency", score: ratingInput(values.potency), weight: 0.15 },
      { key: "terpenes", label: "Terpenes", score: ratingInput(values.terpenes), weight: 0.20 },
      { key: "freshness", label: "Freshness", score: ratingInput(values.freshness), weight: 0.15 },
      { key: "bagAppeal", label: "Bag appeal", score: ratingInput(values.bagAppeal), weight: 0.10 },
      { key: "effects", label: "Effects", score: ratingInput(values.effects), weight: 0.15 },
      { key: "rebuy", label: "Rebuy likelihood", score: ratingInput(values.rebuy), weight: 0.10 }
    ];
    var weightedScore = categories.reduce(function (sum, category) {
      return sum + category.score * category.weight;
    }, 0) * 10;
    var roundedScore = Math.round(weightedScore * 10) / 10;
    var strongest = categories.reduce(function (best, category) {
      return category.score > best.score ? category : best;
    }, categories[0]);
    var weakest = categories.reduce(function (worst, category) {
      return category.score < worst.score ? category : worst;
    }, categories[0]);

    return {
      score: roundedScore,
      grade: ratingGrade(roundedScore),
      strongest: strongest,
      weakest: weakest
    };
  }

  function ratingInput(value) {
    return utils.clamp(utils.safeNumber(value), 0, 10);
  }

  function ratingGrade(score) {
    if (score >= 90) {
      return { text: "Certified Heater", tone: "good" };
    }
    if (score >= 80) {
      return { text: "Strong Rebuy", tone: "good" };
    }
    if (score >= 70) {
      return { text: "Solid Smoke", tone: "good" };
    }
    if (score >= 60) {
      return { text: "Serviceable", tone: "warn" };
    }
    if (score >= 50) {
      return { text: "Suspiciously Mid", tone: "warn" };
    }
    return { text: "Mids Detected", tone: "danger" };
  }

  window.Calculators = {
    calcBulk: calcBulk,
    calcIpr: calcIpr,
    calcMargin: calcMargin,
    calcEdibles: calcEdibles,
    calcUnits: calcUnits,
    calcSpend: calcSpend,
    calcDab: calcDab,
    calcRating: calcRating
  };
})(window);
