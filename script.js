const slider = document.getElementById('sizeSlider');
const earth = document.getElementById("earth");

slider.addEventListener("input", function() {
    const value = slider.value;

    earth.style.width = value * 2 + "px";
    earth.style.height = value * 2 + "px";

});