const title = document.createElement("h2");
title.textContent = "Form Survey Perokok";
title.className = "form-title";
document.body.appendChild(title);

const form = document.createElement("form");
form.className = "form-container";
document.body.appendChild(form);

// nama
const divNama = document.createElement("div");
divNama.className = "form-group";

const labelNama = document.createElement("label");
labelNama.textContent = "Nama:";
labelNama.className = "form-label";

const inputNama = document.createElement("input");
inputNama.type = "text";
inputNama.name = "nama";
inputNama.className = "form-input";

divNama.appendChild(labelNama);
divNama.appendChild(document.createElement("br"));
divNama.appendChild(inputNama);
form.appendChild(divNama);

// umur
const divUmur = document.createElement("div");
divUmur.className = "form-group";

const labelUmur = document.createElement("label");
labelUmur.textContent = "Umur";
labelUmur.className = "form-label";

const inputUmur = document.createElement("input");
inputUmur.type = "number";
inputUmur.name = "umur";
inputUmur.className = "form-input";

divUmur.appendChild(labelUmur);
divUmur.appendChild(document.createElement("br"));
divUmur.appendChild(inputUmur);
form.appendChild(divUmur);

// jenis kelamin
const divGender = document.createElement("div");
divGender.className = "form-group";

const labelGender = document.createElement("label");
labelGender.textContent = "Jenis Kelamin:";
labelGender.className = "form-label";

const br3 = document.createElement("br");

const inputLaki = document.createElement("input");
inputLaki.type = "radio";
inputLaki.name = "gender";
inputLaki.value = "Laki-laki";
inputLaki.className = "form-radio";
const textLaki = document.createTextNode(" Laki-laki");
const br4 = document.createElement("br");

const inputPerempuan = document.createElement("input");
inputPerempuan.type = "radio";
inputPerempuan.name = "gender";
inputPerempuan.value = "Perempuan";
inputPerempuan.className = "form-radio";
const textPerempuan = document.createTextNode(" Perempuan");
const br5 = document.createElement("br");

divGender.appendChild(labelGender);
divGender.appendChild(br3);
divGender.appendChild(inputLaki);
divGender.appendChild(textLaki);
divGender.appendChild(br4);
divGender.appendChild(inputPerempuan);
divGender.appendChild(textPerempuan);
divGender.appendChild(br5);
form.appendChild(divGender);

// status perokok
const divStatus = document.createElement("div");
divStatus.className = "form-group";

const labelStatus = document.createElement("label");
labelStatus.textContent = "Apakah anda seorang perokok?";
labelStatus.className = "form-label";

const br6 = document.createElement("br");

const select = document.createElement("select");
select.name = "status";
select.className = "form-select";

const optDefault = document.createElement("option");
optDefault.textContent = "Pilih Jawaban";

const optYa = document.createElement("option");
optYa.textContent = "Ya";

const optTidak = document.createElement("option");
optTidak.textContent = "Tidak";

select.appendChild(optDefault);
select.appendChild(optYa);
select.appendChild(optTidak);

divStatus.appendChild(labelStatus);
divStatus.appendChild(br6);
divStatus.appendChild(select);
form.appendChild(divStatus);

// brand Rokok
const divBrand = document.createElement("div");
divBrand.className = "form-group";

const labelBrand = document.createElement("label");
labelBrand.textContent = "Brand Rokok yang digunakan:";
labelBrand.className = "form-label";

const br7 = document.createElement("br");

// Sampoerna
const brand1 = document.createElement("input");
brand1.type = "checkbox";
brand1.name = "brand";
brand1.value = "sampoerna";
brand1.className = "form-checkbox";
const text1 = document.createTextNode(" Sampoerna");
const br8 = document.createElement("br");

// Djarum
const brand2 = document.createElement("input");
brand2.type = "checkbox";
brand2.name = "brand";
brand2.value = "djarum";
brand2.className = "form-checkbox";
const text2 = document.createTextNode(" Djarum");
const br9 = document.createElement("br");

// Marlboro
const brand3 = document.createElement("input");
brand3.type = "checkbox";
brand3.name = "brand";
brand3.value = "marlboro";
brand3.className = "form-checkbox";
const text3 = document.createTextNode(" Marlboro");
const br10 = document.createElement("br");

// Gudang Garam Filter
const brand4 = document.createElement("input");
brand4.type = "checkbox";
brand4.name = "brand";
brand4.value = "gudang garam filter";
brand4.className = "form-checkbox";
const text4 = document.createTextNode(" Gudang Garam Filter");
const br11 = document.createElement("br");

// Lainnya
const brand5 = document.createElement("input");
brand5.type = "checkbox";
brand5.name = "brand";
brand5.value = "lainnya";
brand5.className = "form-checkbox";
const text5 = document.createTextNode(" Lainnya");
const br12 = document.createElement("br");

divBrand.appendChild(labelBrand);
divBrand.appendChild(br7);

divBrand.appendChild(brand1);
divBrand.appendChild(text1);
divBrand.appendChild(br8);

divBrand.appendChild(brand2);
divBrand.appendChild(text2);
divBrand.appendChild(br9);

divBrand.appendChild(brand3);
divBrand.appendChild(text3);
divBrand.appendChild(br10);

divBrand.appendChild(brand4);
divBrand.appendChild(text4);
divBrand.appendChild(br11);

divBrand.appendChild(brand5);
divBrand.appendChild(text5);
divBrand.appendChild(br12);

form.appendChild(divBrand);

// button submit
const btn = document.createElement("button");
btn.type = "submit";
btn.textContent = "Submit";
btn.className = "btn-submit";
form.appendChild(btn);
