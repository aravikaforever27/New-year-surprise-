
function unlockWebsite() {
    const password = document.getElementById("password").value;

    if (password === "batman") {
        document.getElementById("login").style.display = "none";
        document.getElementById("welcome").style.display = "block";
    } else {
        document.getElementById("error").textContent =
            "Oops! Wrong password. Try again ♡";
    }
}
