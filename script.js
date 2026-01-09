
const fisrtNumberEl = document.getElementById("firstNumber")
const secondNumberEl = document.getElementById("secondNumber")
const sommaEl = document.getElementById("somma")
const differenzaEl = document.getElementById("differenza")
const moltiplicazioneEl = document.getElementById("moltiplicazione")
const divisioneEl = document.getElementById("divisione")

const buttonCalcEl = document.getElementById("buttonCalc")

buttonCalcEl.addEventListener("click", (e) => {
  e.preventDefault();
  let firstNumberValue = Number(fisrtNumberEl.value)
  let secondNumberValue = Number(secondNumberEl.value)
  let sommaResult = firstNumberValue + secondNumberValue
  let differenzaResult = firstNumberValue - secondNumberValue
  let moltiplicazioneResult = firstNumberValue * secondNumberValue
  let divisioneResult = firstNumberValue / secondNumberValue

  console.log(sommaResult, differenzaResult,moltiplicazioneResult, divisioneResult )


  sommaEl.textContent = sommaResult
  differenzaEl.textContent = differenzaResult
  moltiplicazioneEl.textContent = moltiplicazioneResult
  divisioneEl.textContent = divisioneResult

})



// SECONDO ESERCIZIO

const textToEditEl = document.getElementById("textToEdit")
const buttonMaiuscEl = document.getElementById("buttonMaiusc")
const buttonMinuscEl = document.getElementById("buttonMinusc")
const buttonCamelEl = document.getElementById("buttonCamel")
const buttonInvertEl = document.getElementById("buttonInvert")
const textEditedEl = document.getElementById("textEdited")

buttonMaiuscEl.addEventListener("click", (e) => {
  e.preventDefault();
  let textMaiuscEdited = textToEditEl.value.toUpperCase()
  console.log(textMaiuscEdited)
    textEditedEl.textContent = textMaiuscEdited
})


buttonMinuscEl.addEventListener("click", (e) => {
  e.preventDefault();
  let textMinuscEdited = textToEditEl.value.toLowerCase()

    textEditedEl.textContent = textMinuscEdited
})


buttonCamelEl.addEventListener("click", (e) => {
  e.preventDefault();

  for (let i = 0 ; i < )
  let tuttoMinuscolo = textToEditEl.value.toLowerCase()
  let tuttoMaiuscolo = textToEditEl.value.toUpperCase()
  let arrayParoleMinusc = tuttoMinuscolo.split(" ")
  let arrayParoleMaisuc = tuttoMaiuscolo.split(" ")
  console.log(arrayParoleMinusc)
  console.log(arrayParoleMaisuc)

  arrayParoleMinusc[0][0] = tuttoMaiuscolo[0][0]

   console.log(arrayParoleMinusc[0][0])
  console.log(arrayParoleMaisuc[0][0])



})

