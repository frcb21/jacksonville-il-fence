/* Jacksonville IL Fence: linear-foot cost estimator.
   Per-foot ranges are published 2026 planning figures (see cost sources on the page). */
(function () {
  "use strict";
  var form = document.getElementById("fence-calc");
  if (!form) return;

  var M = {
    wood:       { label: "Wood privacy (pressure-treated)", heights: { "4": [23, 37], "6": [32, 51], "8": [39, 62] } },
    cedar:      { label: "Cedar privacy", heights: { "4": [25, 40], "6": [35, 56], "8": [43, 68] }, note: "Cedar estimated at about 9% above pressure-treated wood (MeasureFence)." },
    vinyl:      { label: "Vinyl", heights: { "4": [39, 56], "6": [54, 78] } },
    aluminum:   { label: "Aluminum / ornamental", heights: { "4": [31, 44], "6": [44, 62] } },
    chainlink:  { label: "Chain link", heights: { "4": [20, 30], "6": [28, 42] } },
    splitrail:  { label: "Split rail", heights: { "standard": [15, 35] }, names: { "standard": "Standard" } },
    woven:      { label: "Farm: woven wire", heights: { "standard": [2.5, 6] }, names: { "standard": "Standard" } },
    barbed:     { label: "Farm: barbed wire", heights: { "standard": [2, 6] }, names: { "standard": "Standard" } },
    hightensile:{ label: "Farm: high tensile", heights: { "standard": [2, 4.5] }, names: { "standard": "Standard" } }
  };
  var WALK = [190, 620];
  var DRIVE = [440, 1400];
  var REMOVAL = [3.33, 8.88];

  var material = form.querySelector("#calc-material");
  var height = form.querySelector("#calc-height");
  var length = form.querySelector("#calc-length");
  var walk = form.querySelector("#calc-walk");
  var drive = form.querySelector("#calc-drive");
  var removal = form.querySelector("#calc-removal");
  var amount = form.querySelector("#calc-amount");
  var detail = form.querySelector("#calc-detail");
  var lines = form.querySelector("#calc-lines");

  function num(el, min, max, fallback) {
    var v = parseFloat(el.value);
    if (isNaN(v)) v = fallback;
    return Math.min(max, Math.max(min, v));
  }
  function money(n) { return "$" + (Math.round(n / 50) * 50).toLocaleString("en-US"); }
  function rate(n) { return "$" + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ""); }

  function fillHeights(keep) {
    var m = M[material.value];
    var prev = keep ? height.value : null;
    var keys = Object.keys(m.heights);
    height.innerHTML = "";
    keys.forEach(function (k) {
      var o = document.createElement("option");
      o.value = k;
      o.textContent = (m.names && m.names[k]) || (k + " ft");
      height.appendChild(o);
    });
    if (prev && keys.indexOf(prev) !== -1) height.value = prev;
    else if (keys.indexOf("6") !== -1) height.value = "6";
    height.disabled = keys.length === 1;
  }

  function update(resetHeight) {
    if (resetHeight) fillHeights(false); else if (!height.options.length) fillHeights(false);
    var m = M[material.value];
    if (!m.heights[height.value]) fillHeights(true);
    var r = m.heights[height.value] || m.heights[Object.keys(m.heights)[0]];
    var ft = num(length, 10, 20000, 150);
    var w = Math.round(num(walk, 0, 20, 0));
    var d = Math.round(num(drive, 0, 20, 0));
    var lo = r[0] * ft, hi = r[1] * ft;
    var items = ["Fence: " + ft.toLocaleString("en-US") + " ft at " + rate(r[0]) + " to " + rate(r[1]) + " per ft = " + money(lo) + " to " + money(hi)];
    if (w) { lo += WALK[0] * w; hi += WALK[1] * w; items.push(w + " walk gate" + (w > 1 ? "s" : "") + ": " + money(WALK[0] * w) + " to " + money(WALK[1] * w)); }
    if (d) { lo += DRIVE[0] * d; hi += DRIVE[1] * d; items.push(d + " driveway or field gate" + (d > 1 ? "s" : "") + ": " + money(DRIVE[0] * d) + " to " + money(DRIVE[1] * d)); }
    if (removal.checked) { lo += REMOVAL[0] * ft; hi += REMOVAL[1] * ft; items.push("Old fence removal: " + money(REMOVAL[0] * ft) + " to " + money(REMOVAL[1] * ft)); }
    amount.textContent = money(lo) + " to " + money(hi);
    var hText = height.disabled ? "" : ", " + height.value + " ft tall";
    detail.textContent = m.label + hText + "." + (m.note ? " " + m.note : "");
    lines.innerHTML = "";
    items.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; lines.appendChild(li); });
  }

  material.addEventListener("change", function () { update(true); });
  height.addEventListener("change", function () { update(false); });
  [length, walk, drive].forEach(function (el) { el.addEventListener("input", function () { update(false); }); });
  removal.addEventListener("change", function () { update(false); });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  fillHeights(false);
  update(false);
})();
