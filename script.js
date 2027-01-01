function unlockWebsite() {
    const password = document.getElementById("password").value;

    if (password === "aravika") {
        document.getElementById("login").style.display = "none";
        document.getElementById("loading").style.display = "block";

        setTimeout(function() {
            document.getElementById("loading").style.display = "none";
            document.getElementById("welcome").style.display = "block";
        }, 2000);

    } else {
        document.getElementById("error").textContent =
            "Oops! Wrong password. Try again ♡";
    }
}

function openLetter() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("letter").style.display = "block";
}

function showSurprise() {
    document.getElementById("letter").style.display = "none";
    document.getElementById("letterContent").style.display = "block";
}
function playSong() {
    const song = document.getElementById("ourSong");

    if (song.paused) {
        song.play();
    } else {
        song.pause();
    }
}
