const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")
const currencyName = document.querySelector(".currency-name")
const currencyImg = document.querySelector(".currency-img")
console.log(currencySelect.value) 

const rates = {
    USD: 5.2,
    EUR: 5.6,
    GBP: 6.5
}
function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")


    const convertedValue = inputCurrencyValue / rates.USD

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrencyValue)

    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(convertedValue)

    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR"
    }).format(convertedValue)

    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP"
    }).format(convertedValue)

    console.log(convertedValue)
if (currencySelect.value == "USD") {
    currencyName.innerHTML = "Dólar americano"
}

if (currencySelect.value == "EUR") {
    currencyName.innerHTML = "Euro"
}

if (currencySelect.value == "GBP") {
    currencyName.innerHTML = "Libra esterlina"
}

if (currencySelect.value == "USD") {
    currencyImg.src = "./assets/eua.png"
}

if (currencySelect.value == "EUR") {
    currencyImg.src = "./assets/euro.png"
}

if (currencySelect.value == "GBP") {
    currencyImg.src = "./assets/libra.png"
}

}

convertButton.addEventListener("click", convertValues)


const botaoTema = document.querySelector("#toggle-tema")

botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("dark")

  if (document.body.classList.contains("dark")) {
    botaoTema.textContent = "☀️"
    botaoTema.title = "Mudar para modo claro"
    localStorage.setItem("tema", "dark")
  } else {
    botaoTema.textContent = "🌙"
    botaoTema.title = "Mudar para modo escuro"
    localStorage.setItem("tema", "light")
  }
})

// Quando abrir a página, lembrar o tema
if (localStorage.getItem("tema") === "dark") {
  document.body.classList.add("dark")
  botaoTema.textContent = "☀️"
}