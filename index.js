const min = 1
const max = 100
const answer = Math.floor(Math.random() * (max - min + 1) + min) 
let running = true
let attempts = 0;
let userInput;

while(running) {
    userInput = window.prompt(`Enter a number between ${min} - ${max}`)
    userInput = Number(userInput)
    if (isNaN(userInput)) {
        window.alert("Please enter a valid number!")
    }
    else if (userInput < min || userInput > max) {
        window.alert("Please enter a valid number!")
    }
    else {
        attempts++
        if (userInput > answer) {
            window.alert("TOO HIGH! Try again")
        }
        else if (userInput < answer) {
            window.alert("TOO LOW! Try again")
        }
        else {
            window.alert(`CORRECT the answer was ${answer}. It took you ${attempts} attempts`)
            running = false
        }
    }
}