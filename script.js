const slider = document.getElementById('sizeSlider');
const earth = document.querySelector(".earth");
const sizeDisplay = document.getElementById('sizeDisplay');

slider.addEventListener("input", function() {
    const value = slider.value;

    earth.style.width = value * 2 + "px";
    earth.style.height = value * 2 + "px";
    
    sizeDisplay.textContent = "Earth size: " + value * 2 + "px";

});