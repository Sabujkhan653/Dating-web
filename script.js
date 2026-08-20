// =====================================
// GET HTML ELEMENTS
// =====================================

const wrapper = document.querySelector(".wrapper");

const question = document.querySelector(".question");

const giff = document.querySelector(".gif");

const yesBtn = document.querySelector(".yes-btn");

const noBtn = document.querySelector(".no-btn");

const dateSection = document.querySelector(".date-section");

const confirmDateBtn =
    document.querySelector("#confirmDateBtn");

const audio =
    document.getElementById("music");

const playPauseButton =
    document.getElementById("playPauseButton");


// =====================================
// YES BUTTON
// =====================================

yesBtn.addEventListener("click", () => {

    // Change question
    question.innerHTML =
        "Yay, Thank you! 🥰";

    // Change GIF
    giff.src = "image/dance.gif";


    // Hide Yes and No buttons
    yesBtn.style.display = "none";

    noBtn.style.display = "none";


    // Hide music button
    playPauseButton.style.display = "none";


    // After 1.5 seconds show date section
    setTimeout(() => {

        question.innerHTML =
            "Let's Fix a Date! 📅💕";

        dateSection.style.display =
            "block";

    }, 1500);

});


// =====================================
// NO BUTTON RUN AWAY
// =====================================

noBtn.addEventListener(
    "mouseenter",
    moveNoButton
);

noBtn.addEventListener(
    "touchstart",
    moveNoButton
);


function moveNoButton() {

    const padding = 20;


    const maxX =
        window.innerWidth -
        noBtn.offsetWidth -
        padding;


    const maxY =
        window.innerHeight -
        noBtn.offsetHeight -
        padding;


    const randomX =
        Math.random() * maxX;


    const randomY =
        Math.random() * maxY;


    noBtn.style.position = "fixed";

    noBtn.style.left =
        `${randomX}px`;

    noBtn.style.top =
        `${randomY}px`;

}


// =====================================
// CONFIRM DATE
// =====================================

confirmDateBtn.addEventListener(
    "click",
    confirmDate
);


function confirmDate() {

    // Get selected date
    const date =
        document.getElementById("date").value;


    // Get selected time
    const time =
        document.getElementById("time").value;


    // Check if empty
    if (date === "" || time === "") {

        alert(
            "Please choose both date and time ❤️"
        );

        return;
    }


    // Create Date object
    const selectedDate =
        new Date(`${date}T${time}`);


    // Format date
    const formattedDate =
        selectedDate.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );


    // Format time
    const formattedTime =
        selectedDate.toLocaleTimeString(
            "en-US",
            {
                hour: "numeric",
                minute: "2-digit"
            }
        );


    // =================================
    // FINAL MESSAGE
    // =================================

    question.innerHTML =
        "It's a Date! 💕🥰";


    // Change GIF
    giff.src =
        "image/gif2.gif";


    // Replace date section
    dateSection.innerHTML = `

        <div class="final-date">

            <h2>
                It's a Date! 💕
            </h2>


            <p>
                I'll see you on
            </p>


            <p>
                <strong>
                    ${formattedDate}
                </strong>
            </p>


            <p>
                at
            </p>


            <p>
                <strong>
                    ${formattedTime} ⏰
                </strong>
            </p>


            <p>
                Can't wait to see you! 🥰❤️
            </p>

        </div>

    `;

}


// =====================================
// MUSIC PLAY / PAUSE
// =====================================

function togglePlay() {

    if (audio.paused) {

        audio.play();

        playPauseButton.src =
            "image/pause (1).png";

    } else {

        audio.pause();

        playPauseButton.src =
            "image/play.png";

    }

}