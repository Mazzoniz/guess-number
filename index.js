var newGamebtn = document.getElementById('newGameButton')
var messageAttempt = document.getElementById('textOutput')
var numberGoal = Math.floor(Math.random() * 101)
var numberAttempts = 0
var guesses = []

//Teste para acertar o número de imediato
console.log(numberGoal)

// Função para entrada do input (enter)
function generate() {
    if (event.key == 'Enter') {
        initGame() //Inicia o jogo
    } 
}

function initGame() { //Função de início o jogo
    var attempt = (document.getElementById('inputBox').value)
    numberValidation(attempt)
}

function numberValidation(attempt) { //Muda as tentativas e chama a função de dica
    numberAttempts++ 
    document.getElementById('attempts').textContent = numberAttempts
    guesses.push(' ' + attempt)
    document.getElementById('guesses').textContent = guesses
    Tip(attempt) //dica
}

function Tip(attempt) {
    if (numberAttempts <= 10) {
        if (attempt ==  numberGoal) {
            messageAttempt.textContent = 'Congratulation!!!'
            document.getElementById('inputBox').setAttribute('Readonly', 'Readonly')
        }else{
            if (attempt > numberGoal) {
                messageAttempt.textContent = 'Your number is too high!!'
                clear()
            }else{
                messageAttempt.textContent = 'Your number is too low!!'
                clear()
            }
        }
    }else{
        messageAttempt.textContent = 'You Lose! The computer number was ' + numberGoal 
        document.getElementById('inputBox').setAttribute('Readonly', 'Readonly')
    }
}

//Recarrega a página para um novo jogo
newGamebtn.addEventListener('click', function(){
    window.location.reload()
})

//Limpa o input
function clear() {
    document.getElementById('inputBox').value = ''
}