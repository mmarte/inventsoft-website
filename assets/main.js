/* ===== CONFIGURE BEFORE LAUNCH ===== */
var INVENTSOFT = {
  whatsapp: "14128678499",            // TODO: your WhatsApp number, digits only with country code (1809...)
  email: "ventas@inventsoft.com.do"   // TODO: your sales email
};
/* =================================== */
(function () {
  var lang = document.documentElement.lang === "en" ? "en" : "es";
  var T = {
    es: { hello: "Hola, quiero una cotización de InventSoft.", name: "Nombre", biz: "Negocio", users: "Usuarios", terms: "Cajas/terminales", br: "Sucursales", city: "Ciudad", msg: "Comentarios", subj: "Cotización InventSoft" },
    en: { hello: "Hello, I would like a quote for InventSoft.", name: "Name", biz: "Business", users: "Users", terms: "Terminals", br: "Branches", city: "City", msg: "Notes", subj: "InventSoft quote request" }
  }[lang];
  function wa(text) { return "https://wa.me/" + INVENTSOFT.whatsapp + "?text=" + encodeURIComponent(text); }
  document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = wa(T.hello); a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-mail]").forEach(function (a) { a.href = "mailto:" + INVENTSOFT.email + "?subject=" + encodeURIComponent(T.subj); a.textContent = INVENTSOFT.email; });
  var f = document.getElementById("quote");
  if (f) f.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(f), L = [T.hello];
    [["name", "name"], ["biz", "biz"], ["city", "city"], ["users", "users"], ["terms", "terms"], ["br", "br"], ["msg", "msg"]].forEach(function (k) {
      var v = (d.get(k[0]) || "").toString().trim(); if (v) L.push(T[k[1]] + ": " + v);
    });
    var text = L.join("\n");
    if (d.get("via") === "email") location.href = "mailto:" + INVENTSOFT.email + "?subject=" + encodeURIComponent(T.subj) + "&body=" + encodeURIComponent(text);
    else window.open(wa(text), "_blank", "noopener");
  });
})();
