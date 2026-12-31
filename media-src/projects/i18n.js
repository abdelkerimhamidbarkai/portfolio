(function () {
  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") === "en" ? "en" : "fr";
  window.PROJECT_LANG = lang;
  window.PROJECT_V = params.get("v") || "1";
  document.documentElement.dataset.v = window.PROJECT_V;
  document.documentElement.lang = lang;

  window.applyStaticI18n = function (dict) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = dict[el.dataset.i18n];
      if (value === undefined) return;
      if (el.dataset.html === "true") el.innerHTML = value;
      else el.textContent = value;
    });
  };
})();
