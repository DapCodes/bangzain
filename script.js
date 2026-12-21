(function () {
  var NOMOR = "6285234402256";
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  var sapa = "Halo Bang Zain Bike, saya mau tanya soal sepeda.";
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = "https://wa.me/" + NOMOR + "?text=" + encodeURIComponent(sapa);
    a.target = "_blank";
    a.rel = "noopener";
  });

  var form = document.getElementById("form-wa");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var baris = ["Halo Bang Zain Bike,", "", "Kebutuhan: " + v("f-layanan")];
      if (v("f-sepeda")) baris.push("Sepeda: " + v("f-sepeda"));
      if (v("f-keluhan")) baris.push("Keluhan: " + v("f-keluhan"));
      baris.push("", "Kapan sebaiknya saya bawa ke bengkel? Terima kasih.");
      window.open("https://wa.me/" + NOMOR + "?text=" + encodeURIComponent(baris.join("\n")), "_blank", "noopener");
    });
  }
})();
