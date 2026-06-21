let bonusPoints = 50
console.log(bonusPoints)

bonusPoints = bonusPoints + 50
console.log(bonusPoints)

bonusPoints = bonusPoints - 75
console.log(bonusPoints)

bonusPoints = bonusPoints + 45
console.log(bonusPoints)

let lapsCompleted = 0

function incrementLap() {
    lapsCompleted = lapsCompleted + 1
}
incrementLap()
incrementLap()
incrementLap()

console.log(lapsCompleted)


let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
let count = 0

console.log(saveEl)

const btn = document.getElementById("myButton");
if (btn) {
  btn.onclick = () => alert("Button clicked!");
}

function increment() {
    count += + 1
    countEl.innerText = count
}


let incrementBtn = document.getElementById("increment-btn")
incrementBtn.onclick = function() {
    count = count + 1
    countEl.innerText = count
}
console.log(incrementBtn)

function save(){
    let countStr = count + " - "

    saveEl.textContent += countStr
    console.log(count)
    countEl.textContent = 0
    return count = 0
}

save()

let username = "per"

let message ="You have three notifications"

let messageToUser = message + "," + username + "!"
console.log(messageToUser);

// Create two variables, name and greeting. The name variable should store your name,

let name = "Angie"
// and the greeting should store e.g. "Hi, my name is "
let firstGreeting = "Hi, my name is "
// Create a third variable, myGreeting, that contatenates the two strings
let myGreeting = firstGreeting + name
// Log myGreeting to the console
console.log(myGreeting)

console.log(4+5) //9
console.log("2" + "4") //"24"
console.log("5" + 1) //"51"
console.log(100 + "100")//"100100"


// Grab

let welcomeEl = document.getElementById("welcomeEl")

// Create
let greeting = "Welcome back,"
// and the greeting we want to render on the page

// Render the welcome message using welcomeEl.innerText
welcomeEl.innerText = greeting  + name;

welcomeEl.innerText += "👋";