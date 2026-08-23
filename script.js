/* =====================================================
   BIRTHDAY WEBSITE SETTINGS
   ===================================================== */


/* CHANGE DOB HERE */

const correctDOB = "2006-08-24";


/* CHANGE BIRTHDAY DATE HERE */

const birthdayDate = "August 24, 2026 00:00:00";


/* =====================================================
   DOB UNLOCK
   ===================================================== */

function checkDOB() {

    const dobInput = document.getElementById("dob");

    const error = document.getElementById("error");

    if (!dobInput) {
        return;
    }

    const enteredDOB = dobInput.value;

    if (enteredDOB === correctDOB) {

        localStorage.setItem(
            "birthdayUnlocked",
            "true"
        );

        window.location.href = "wishes.html";

    } else {

        error.innerHTML =
            "❌ Wrong Date of Birth! Try Again ❤️";

        dobInput.classList.add("wrong");

        setTimeout(function () {

            dobInput.classList.remove("wrong");

        }, 500);

    }
}


/* =====================================================
   THEME
   ===================================================== */

function toggleTheme() {

    document.body.classList.toggle("light-mode");

}


/* =====================================================
   MUSIC PLAYER
   ===================================================== */

const music =
    document.getElementById("birthdayMusic");

const progress =
    document.getElementById("progress");

const volume =
    document.getElementById("volume");

const currentTimeDisplay =
    document.getElementById("currentTime");

const durationDisplay =
    document.getElementById("duration");


function playMusic() {

    if (!music) {
        return;
    }

    music.play()
        .catch(function(error) {

            console.log(
                "Music could not start:",
                error
            );

        });

}


function pauseMusic() {

    if (!music) {
        return;
    }

    music.pause();

}


function stopMusic() {

    if (!music) {
        return;
    }

    music.pause();

    music.currentTime = 0;

    if (progress) {

        progress.value = 0;

    }

    if (currentTimeDisplay) {

        currentTimeDisplay.innerHTML =
            "0:00";

    }

}


if (music) {

    music.volume = 0.7;


    music.addEventListener(
        "loadedmetadata",
        function() {

            if (durationDisplay) {

                durationDisplay.innerHTML =
                    formatTime(
                        music.duration
                    );

            }

        }
    );


    music.addEventListener(
        "timeupdate",
        function() {

            if (!music.duration) {
                return;
            }

            const percentage =
                (music.currentTime /
                music.duration) * 100;


            if (progress) {

                progress.value =
                    percentage;

            }


            if (currentTimeDisplay) {

                currentTimeDisplay.innerHTML =
                    formatTime(
                        music.currentTime
                    );

            }

        }
    );

}


if (progress) {

    progress.addEventListener(
        "input",
        function() {

            if (!music || !music.duration) {
                return;
            }

            music.currentTime =
                (progress.value / 100) *
                music.duration;

        }
    );

}


if (volume) {

    volume.addEventListener(
        "input",
        function() {

            if (music) {

                music.volume =
                    volume.value;

            }

        }
    );

}


function formatTime(seconds) {

    if (isNaN(seconds)) {

        return "0:00";

    }

    const minutes =
        Math.floor(seconds / 60);

    const secondsPart =
        Math.floor(seconds % 60);

    return (
        minutes +
        ":" +
        (secondsPart < 10 ? "0" : "") +
        secondsPart
    );

}


/* =====================================================
   COUNTDOWN
   ===================================================== */

function updateCountdown() {

    const countdown =
        document.getElementById("countdown");

    if (!countdown) {
        return;
    }

    const target =
        new Date(birthdayDate).getTime();

    const now =
        new Date().getTime();

    const difference =
        target - now;


    if (difference <= 0) {

        countdown.innerHTML =
            "🎉 TODAY IS YOUR SPECIAL DAY! 🎉";

        return;

    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (difference /
            (1000 * 60 * 60)) % 24
        );


    const minutes =
        Math.floor(
            (difference /
            (1000 * 60)) % 60
        );


    const seconds =
        Math.floor(
            (difference / 1000) % 60
        );


    countdown.innerHTML =
        days + " Days " +
        hours + " Hours " +
        minutes + " Minutes " +
        seconds + " Seconds";

}


setInterval(
    updateCountdown,
    1000
);

updateCountdown();


/* =====================================================
   CANDLES
   ===================================================== */

function blowCandles() {

    const candle1 =
        document.getElementById("candle1");

    const candle2 =
        document.getElementById("candle2");

    const candle3 =
        document.getElementById("candle3");

    const message =
        document.getElementById(
            "candleMessage"
        );


    if (candle1) {
        candle1.innerHTML = "💨";
    }

    if (candle2) {
        candle2.innerHTML = "💨";
    }

    if (candle3) {
        candle3.innerHTML = "💨";
    }

    if (message) {

        message.innerHTML =
            "✨ Make a beautiful wish! ✨";

    }

}


/* =====================================================
   SECRET LETTER
   ===================================================== */

const letterMessage =
    "You are a truly special person. ❤️ " +
    "I hope this birthday brings you endless " +
    "happiness, beautiful memories and success. " +
    "Never stop smiling and always keep believing " +
    "in yourself. May all your dreams come true. " +
    "Happy Birthday! 🎂🎉❤️";


let letterIndex = 0;


function openLetter() {

    const letter =
        document.getElementById("letter");

    const button =
        document.getElementById(
            "letterButton"
        );


    if (!letter) {
        return;
    }


    letter.classList.add("show");


    if (button) {

        button.style.display =
            "none";

    }


    typeLetter();

}


function typeLetter() {

    const text =
        document.getElementById(
            "letterText"
        );


    if (!text) {
        return;
    }


    if (
        letterIndex <
        letterMessage.length
    ) {

        text.innerHTML +=
            letterMessage.charAt(
                letterIndex
            );

        letterIndex++;


        setTimeout(
            typeLetter,
            40
        );

    }

}


/* =====================================================
   GIFT
   ===================================================== */

function openGift() {

    const gift =
        document.getElementById("gift");

    const message =
        document.getElementById(
            "giftMessage"
        );


    if (gift) {

        gift.innerHTML =
            "🎁✨";

        gift.style.animation =
            "bounce 0.5s infinite alternate";

    }


    if (message) {

        message.innerHTML =
            "🎉 Surprise! You are amazing! ❤️";

    }


    createConfetti();

}


/* =====================================================
   MAKE A WISH
   ===================================================== */

function makeWish() {

    const message =
        document.getElementById(
            "wishMessage"
        );


    if (message) {

        message.innerHTML =
            "🕯️ Your wish has been sent to the stars! ✨❤️";

    }


    createConfetti();

}


/* =====================================================
   CONFETTI
   ===================================================== */

function createConfetti() {

    const container =
        document.getElementById(
            "confettiContainer"
        );


    if (!container) {
        return;
    }


    for (
        let i = 0;
        i < 80;
        i++
    ) {

        const piece =
            document.createElement(
                "div"
            );


        piece.innerHTML =
            ["🎉", "✨", "❤️", "🎊", "⭐"]
            [Math.floor(
                Math.random() * 5
            )];


        piece.style.position =
            "fixed";

        piece.style.left =
            Math.random() * 100 + "%";

        piece.style.top =
            "-30px";

        piece.style.fontSize =
            Math.random() * 20 + 15 + "px";

        piece.style.zIndex =
            "9999";

        piece.style.transition =
            "transform 3s linear, opacity 3s";

        container.appendChild(
            piece
        );


        setTimeout(function() {

            piece.style.transform =
                "translateY(" +
                (window.innerHeight + 100) +
                "px) rotate(720deg)";

            piece.style.opacity =
                "0";

        }, 50);


        setTimeout(function() {

            piece.remove();

        }, 3500);

    }

}


/* =====================================================
   FIREWORKS
   ===================================================== */

function startFireworks() {

    const canvas =
        document.getElementById(
            "fireworksCanvas"
        );


    if (!canvas) {
        return;
    }


    const ctx =
        canvas.getContext("2d");


    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;


    const particles = [];


    for (
        let explosion = 0;
        explosion < 5;
        explosion++
    ) {

        const centerX =
            Math.random() *
            canvas.width;

        const centerY =
            Math.random() *
            (canvas.height * 0.6);


        for (
            let i = 0;
            i < 70;
            i++
        ) {

            const angle =
                Math.random() *
                Math.PI * 2;

            const speed =
                Math.random() * 8 + 2;


            particles.push({

                x: centerX,

                y: centerY,

                dx:
                    Math.cos(angle) *
                    speed,

                dy:
                    Math.sin(angle) *
                    speed,

                life: 100,

                hue:
                    Math.random() * 360

            });

        }

    }


    function animateFireworks() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        particles.forEach(
            function(p) {

                ctx.beginPath();


                ctx.arc(
                    p.x,
                    p.y,
                    3,
                    0,
                    Math.PI * 2
                );


                ctx.fillStyle =
                    "hsl(" +
                    p.hue +
                    ", 100%, 60%)";


                ctx.fill();


                p.x += p.dx;

                p.y += p.dy;

                p.dy += 0.05;

                p.life--;

            }
        );


        const active =
            particles.filter(
                function(p) {

                    return p.life > 0;

                }
            );


        if (active.length > 0) {

            requestAnimationFrame(
                animateFireworks
            );

        }

        else {

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

        }

    }


    animateFireworks();


    const finalMessage =
        document.getElementById(
            "finalMessage"
        );


    if (finalMessage) {

        finalMessage.style.display =
            "block";

    }

}


/* =====================================================
   AUTOMATIC CONFETTI ON BIRTHDAY PAGE
   ===================================================== */

if (
    document.body &&
    document.body.classList.contains(
        "birthday"
    )
) {

    setTimeout(
        createConfetti,
        1000
    );

}