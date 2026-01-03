document.querySelector("button").addEventListener("click", function () {
    alert("Thank you for contacting me!");
});

document.getElementById("darkModeBtn").onclick = function () {
    document.body.classList.toggle("dark");
};
