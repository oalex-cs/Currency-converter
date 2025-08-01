// Armazenar elementos HTML em variáveis
const inputElement = document.querySelector("#input");
const moeda1Element = document.querySelector("#moeda1");
const moeda2Element = document.querySelector("#moeda2");
const outputElement = document.querySelector("#output");
const convertButton = document.querySelector("#convert-button");

// Função para conversão
function convert() {
    const moeda1Value = moeda1Element.value;
    const moeda2Value = moeda2Element.value;

    if (moeda1Value === moeda2Value) {
        outputElement.value = inputElement.value;
        return;
    }

    let real_valor

    switch(moeda1Value){
        case "real":
            real_valor = inputElement.value
            break
        case "dollar":
            real_valor = inputElement.value * 5.55
            break
        case "euro":
            real_valor = inputElement.value * 6.41
            break
        case "libra":
            real_valor = inputElement.value * 7.35
            break
    }

    let result

    switch(moeda2Value){
        case "real":
            result = real_valor
            break
        case "dollar":
            result = real_valor / 5.55
            break
        case "euro":
            result = real_valor / 6.41
            break
        case "libra":
            result = real_valor / 7.35
            break
    }

    let resultArredondado = result.toFixed(2);

    outputElement.value = result;

    // console.log(moeda1Value, moeda2Value);
    // console.log(result)
}

convertButton.addEventListener('click', convert);