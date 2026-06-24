//this function changes the color of the button when it hovers on it//
function changeColor(element, hover){
    if (hover==true){
        element.style.backgroundColor="#d66676ba"
    } else {
        element.style.backgroundColor="#d9dadd"
    }
}
//this function will turn on nightmode// 
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}