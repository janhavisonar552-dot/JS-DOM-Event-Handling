
// Select greeting heading
const greeting = document.getElementById("greeting");

// Select name input
const nameInput = document.getElementById("nameInput");

// Select greet button
const greetBtn = document.getElementById("greetBtn");

// Select message paragraph
const message = document.getElementById("message");


// Greeting button functionality

greetBtn.addEventListener("click", function() {

    const name = nameInput.value.trim();

    if (name === "") {

        message.textContent = "Please enter your name!";

        greeting.textContent = "Hello";

    } else {

        greeting.textContent = "Hello, " + name;

        message.textContent = "Welcome, " + name + "!";

    }

});


// Select all colour boxes

const colorBoxes = document.querySelectorAll(".color-box");


// Add click event to each box

colorBoxes.forEach(function(box) {

    box.addEventListener("click", function() {

        // Get the colour from data-color

        const color = box.dataset.color;

        // Change background colour using DOM

        box.style.backgroundColor = color;

        // Change text colour for visibility

        box.style.color =
            color === "yellow" ? "black" : "white";

        console.log(color + " box clicked");

    });

});
