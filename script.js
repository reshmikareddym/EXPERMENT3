
function toggleFavourite(button) {
    button.classList.toggle("favourited");

    if (button.classList.contains("favourited")) {
        button.innerHTML = "♥";
    } else {
        button.innerHTML = "♡";
    }
}
