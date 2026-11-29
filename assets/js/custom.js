document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const resetBtn = document.getElementById("resetBtn");
  const resultDiv = document.getElementById("formResult");

  const vardas = document.getElementById("vardas");
  const pavarde = document.getElementById("pavarde");
  const elPastas = document.getElementById("elPastas");
  const telefonas = document.getElementById("telefonas");
  const adresas = document.getElementById("adresas");
  const k1 = document.getElementById("klausimas1");
  const k2 = document.getElementById("klausimas2");
  const k3 = document.getElementById("klausimas3");

  // Pagalbinė funkcija klaidai parodyti (raudonas rėmelis + tekstas)
  function rodytiKlaida(laukas, zinute) {
    const klaidosVieta = document.getElementById(laukas.id + "Error");
    if (zinute !== "") {
      laukas.style.borderColor = "red";
      if (klaidosVieta) {
        klaidosVieta.textContent = zinute;
        klaidosVieta.style.display = "block";
      }
      return false;
    } else {
      laukas.style.borderColor = "";
      if (klaidosVieta) {
        klaidosVieta.textContent = "";
        klaidosVieta.style.display = "none";
      }
      return true;
    }
  }

  // Tikriname visus laukus ir įjungiame/išjungiame mygtuką "Siųsti"
  function tikrintiForma() {
    const raidziuTaisykle = /^[a-zA-ZąčęėįšųūžĄČĘĖĮŠŲŪŽ\s-]+$/;
    const pastoTaisykle = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let geraiVardas = vardas.value.trim() !== "" && raidziuTaisykle.test(vardas.value);
    rodytiKlaida(vardas, geraiVardas ? "" : "Įveskite teisingą vardą (tik raidės)");

    let geraiPavarde = pavarde.value.trim() !== "" && raidziuTaisykle.test(pavarde.value);
    rodytiKlaida(pavarde, geraiPavarde ? "" : "Įveskite teisingą pavardę (tik raidės)");

    let geraiPastas = pastoTaisykle.test(elPastas.value.trim());
    rodytiKlaida(elPastas, geraiPastas ? "" : "Neteisingas el. paštas");

    let geraiAdresas = adresas.value.trim() !== "";
    rodytiKlaida(adresas, geraiAdresas ? "" : "Adresas negali būti tuščias");

    // Tikriname, ar vertinimo klausimai yra tarp 1 ir 10
    let sk1 = Number(k1.value);
    let geraiK1 = k1.value.trim() !== "" && sk1 >= 1 && sk1 <= 10;
    rodytiKlaida(k1, geraiK1 ? "" : "Nuo 1 iki 10");

    let sk2 = Number(k2.value);
    let geraiK2 = k2.value.trim() !== "" && sk2 >= 1 && sk2 <= 10;
    rodytiKlaida(k2, geraiK2 ? "" : "Nuo 1 iki 10");

    let sk3 = Number(k3.value);
    let geraiK3 = k3.value.trim() !== "" && sk3 >= 1 && sk3 <= 10;
    rodytiKlaida(k3, geraiK3 ? "" : "Nuo 1 iki 10");

    // Telefono formatas privalo būti: "+370 6xx xxxxx"
    let geraiTel = /^\+370 6\d{2} \d{5}$/.test(telefonas.value);

    // Mygtukas aktyvus tik jei VISKAS gerai
    submitBtn.disabled = !(
      geraiVardas &&
      geraiPavarde &&
      geraiPastas &&
      geraiAdresas &&
      geraiK1 &&
      geraiK2 &&
      geraiK3 &&
      geraiTel
    );
  }

  // Telefono numerio formatavimas realiu laiku (+370 6xx xxxxx)
  telefonas.addEventListener("input", function () {
    let sk = telefonas.value.replace(/\D/g, ""); // paliekam tik skaičius

    if (sk.startsWith("86")) {
      sk = "370" + sk.slice(1);
    } else if (sk.startsWith("6")) {
      sk = "370" + sk;
    } else if (!sk.startsWith("3706") && sk.length > 0) {
      sk = "3706" + sk.replace(/^370?/, "");
    }

    sk = sk.slice(0, 11); // max 11 skaitmenų

    let tekstas = "";
    if (sk.length > 0) tekstas = "+" + sk.slice(0, 3);
    if (sk.length > 3) tekstas += " " + sk.slice(3, 6);
    if (sk.length > 6) tekstas += " " + sk.slice(6, 11);

    telefonas.value = tekstas;
    tikrintiForma();
  });

  // Tikriname formą kaskart ką nors įvedus
  form.addEventListener("input", tikrintiForma);

  // Paspaudus "Siųsti"
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // sustabdom puslapio perkrovimą

    const duomenys = {
      vardas: vardas.value.trim(),
      pavarde: pavarde.value.trim(),
      elPastas: elPastas.value.trim(),
      telefonas: telefonas.value.trim(),
      adresas: adresas.value.trim(),
      klausimas1: Number(k1.value),
      klausimas2: Number(k2.value),
      klausimas3: Number(k3.value),
    };

    console.log(duomenys); // išvedam į konsolę

    const vidurkis = (
      (duomenys.klausimas1 + duomenys.klausimas2 + duomenys.klausimas3) /
      3
    ).toFixed(1);

    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
      <p>Vardas: ${duomenys.vardas}</p>
      <p>Pavardė: ${duomenys.pavarde}</p>
      <p>El. paštas: ${duomenys.elPastas}</p>
      <p>Tel. Numeris: ${duomenys.telefonas}</p>
      <p>Adresas: ${duomenys.adresas}</p>
      <p><strong>${duomenys.vardas} ${duomenys.pavarde}: ${vidurkis}</strong></p>
    `;
  });

  // Paspaudus "Išvalyti"
  resetBtn.addEventListener("click", function () {
    form.reset();
    resultDiv.innerHTML = "";
    resultDiv.style.display = "none";
    submitBtn.disabled = true;

    // Nuimam raudonus rėmelius ir klaidas
    [vardas, pavarde, elPastas, adresas, k1, k2, k3].forEach((laukas) =>
      rodytiKlaida(laukas, "")
    );
  });
});
