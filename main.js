var celsInput = document.querySelector('#celsInput');
var fahrInput = document.querySelector('#fahrInput');
var kelvinInput = document.querySelector('#kelvinInput');
var isUpdate = false;
fahrInput.addEventListener("input", function () {
    if (isUpdate) return;
    if (fahrInput.value === "")
    {
        celsInput.value = "";
        kelvinInput.value = "";
        return;
    }

    isUpdate = true;
    var fahrValue = Number(fahrInput.value);
    celsInput.value = (5 / 9) *(fahrValue - 32);
    kelvinInput.value = (5 / 9) * (fahrValue - 32) + 273.15;
    isUpdate = false;
})
celsInput.addEventListener("input", function () {
    if (isUpdate) return;
    if (celsInput.value === "") {
        fahrInput.value = "";
        kelvinInput.value = "";
        return;
    }

    isUpdate = true;
    var celsValue = Number(celsInput.value);
    fahrInput.value = (9 / 5) * celsValue + 32;
    kelvinInput.value = celsValue + 273.15;
    isUpdate = false;
})
kelvinInput.addEventListener("input", function () {
    if (isUpdate) return;
    if (kelvinInput.value === "") {
        celsInput.value = "";
       fahrInput.value = "";
        return;
    }
    isUpdate = true;
    var kelvinValue = Number(kelvinInput.value);
     fahrInput.value =(9/5)*(kelvinValue-273.15)+32;
    celsInput.value = kelvinValue - 273.15;
    isUpdate = false;
})