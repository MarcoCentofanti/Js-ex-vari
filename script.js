

/*
Crea una pagina che permetta di inserire due numeri all’utente e, tramite dei pulsanti dedicati, calcolare e mostrare nella pagina: la somma, la differenza, la moltiplicazione e la divisione. Ogni operazione deve essere eseguita solo quando l’utente clicca sul relativo pulsante ed entrambi i numeri sono stati inseriti.
*/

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
/*
Crea un convertitore di testo: l'utente inserisce una frase e può trasformarla in MAIUSCOLO, minuscolo, Iniziali Maiuscole, o invertire l'ordine delle parole.
*/

const textToEditEl = document.getElementById("textToEdit")
const buttonMaiuscEl = document.getElementById("buttonMaiusc")
const buttonMinuscEl = document.getElementById("buttonMinusc")
const buttonCamelEl = document.getElementById("buttonCamel")
const buttonInvertEl = document.getElementById("buttonInvert")
const textEditedEl = document.getElementById("textEdited")



//  tutto MAIUSCOLO
buttonMaiuscEl.addEventListener("click", (e) => {
  e.preventDefault();

  let textMaiuscEdited = textToEditEl.value.toUpperCase()
  console.log(textMaiuscEdited)
  textEditedEl.textContent = textMaiuscEdited
})


//  tutto minuscolo
buttonMinuscEl.addEventListener("click", (e) => {
  e.preventDefault();
  let textMinuscEdited = textToEditEl.value.toLowerCase()
  
  textEditedEl.textContent = textMinuscEdited
})


//  tutto camleCase
buttonCamelEl.addEventListener("click", (e) => {
  e.preventDefault();
  // prendo l'input e lo trasformo sia in minuscolo che in maiuscolo
  let fraseDaModificare = textToEditEl.value
  let paroleArray = capitolFrase(fraseDaModificare).split(" ")
  textEditedEl.textContent = paroleArray.join("")
  
}
)

function capitolFrase(frase) {
  let allUpper = frase.toUpperCase();
  let allLower = frase.toLowerCase();
  let fraseModificata = "";
  for (let i = 0; i < frase.length; i++) {
    if (i === 0 || frase[i - 1] === " ") {
      fraseModificata += allUpper[i];
    } else {
      fraseModificata += allLower[i];
    }
  } return fraseModificata
}

//  tutto invertito

buttonInvertEl.addEventListener("click", (e) => {
  e.preventDefault();

  let fraseDaInverite = textEditedEl.textContent
  let fraseInvertita = ""
  for (i = fraseDaInverite.length - 1; i >= 0; i-- ){
    fraseInvertita += fraseDaInverite[i]
    textEditedEl.textContent = fraseInvertita
  }
})