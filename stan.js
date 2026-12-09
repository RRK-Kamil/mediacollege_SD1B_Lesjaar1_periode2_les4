document.addEventListener("DOMContentLoaded", () => {
	document.querySelector("#myButton")?.click();
});
const button = document.querySelector("#myButton");
button.addEventListener("click", () => {
    alert("Button clicked!");
});