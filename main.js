/*functions for all of the buttons */

function greetUser() {
   var message = document.getElementById("welcomeMessage");

   if (message.textContent === "") {
        message.textContent = "I am an Aquarius and I have a sweet tooth.🍫♒️";  
   } else {
        message.textContent = "";  
   }
}

function showFunFact() {
   var funFact = document.getElementById("funFact");

   if (funFact.textContent === "HTML was created by Tim Berners-Lee in 1991.") {
        funFact.textContent = "JavaScript was created in just 10 days by Brendan Eich in 1995.";
   } else {
        funFact.textContent = "HTML was created by Tim Berners-Lee in 1991.";
   }
}
function changeBackgroundColor() {
    var bckgrndcolor = document.body;

    if (bckgrndcolor.style.backgroundColor === "rgb(62, 2, 38)") {
        bckgrndcolor.style.backgroundColor = "black";
    } else {
        bckgrndcolor.style.backgroundColor = "rgb(62, 2, 38)";
    }
}