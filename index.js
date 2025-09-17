// To handle the Click
for (var i = 0; i < document.querySelectorAll(".drum").length; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", handleClick);
}

// Detect which button using arrow cursor was Pressed
function handleClick() {
  var buttonSwitch = this.innerHTML;
  makeSound(buttonSwitch);
  addAnimation(buttonSwitch);
}

// // Detect which key was Pressed

// 1. document.addEventListener("keydown",function(event){
//  makeSound(event.key);
// });

document.addEventListener("keydown", keyCheck);
function keyCheck(eventt){
  makeSound(eventt.key);
  addAnimation(eventt.key);
};

// Switch the Key or the Button Pressed to make the Sound
function makeSound(key){
  
  switch (key) {
    case "w":
            var tom1 = new Audio("sounds/tom-1.mp3");
            tom1.play();
      break;
    case "a":
            var tom2 = new Audio("sounds/tom-2.mp3");
            tom2.play();
      break;
    case "s":
            var tom3 = new Audio("sounds/tom-3.mp3");
            tom3.play();
      break;
    case "d":
            var tom4 = new Audio("sounds/tom-4.mp3");
            tom4.play();
      break;
    case "j":
            var kickbass = new Audio("sounds/kick-bass.mp3");
            kickbass.play();
      break;
    case "k":
            var crash = new Audio("sounds/crash.mp3");
            crash.play();
      break;
    case "l":
            var snare = new Audio("sounds/snare.mp3");
            snare.play();
      break;
  }
}

function addAnimation(key){

  var activeAnimation = document.querySelector("." + key);

  activeAnimation.classList.add("pressed");

  setTimeout(function(){
    activeAnimation.classList.remove("pressed");
  },100);
}