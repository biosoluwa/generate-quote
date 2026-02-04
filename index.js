import { quotes } from "./data.js";

document.addEventListener('click', function(e){
    if(e.target.id === 'new-quote'){
        displayQuote()
    }else if(e.target.id === 'reset'){
        count = 0
    updateQuoteCount()   
 }
})

    let previousIndex = 0
    let count = 0
function displayQuote(){
    let randomNumber = Math.floor(Math.random() * quotes.length)
    while(previousIndex === randomNumber){
        randomNumber = Math.floor(Math.random() * quotes.length)
    } 
      const newQuote = `<p>"${quotes[randomNumber].text}"</p>`
      const author = `<p>--${quotes[randomNumber].author}</p>`
        document.getElementById('author').innerHTML = author
        document.getElementById('quote').innerHTML = newQuote
        previousIndex = randomNumber
        count++
       updateQuoteCount()
}

function updateQuoteCount(){
            document.getElementById('count').textContent = "Number of quotes: " + count
}