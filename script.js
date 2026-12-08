// Viki's Jungle - script.js

// מערך של כל החיות באתר
// name - שם החיה, זהה ל-id ב-HTML ולשם קובץ הסאונד
// key - הקוד של המקש במקלדת
// message -  הטקסט שמופיע כשלוחצים על החיה
//כל החיות הן מהגלריה האישית שלי ולכל אחת יש סיפור משלה
const animals = [
    { name: "dog",      key: "KeyD", message: "Woof woof! Lichy wants to go out" },
    { name: "cat",      key: "KeyC", message: "Purrr... Moris wants to eat" },
    { name: "cow",      key: "KeyM", message: "Moooo! The cow from Afikim says hello" },
    { name: "elephant", key: "KeyE", message: "The Thai elephant never forgets you" },
    { name: "goat",     key: "KeyG", message: "Baaa! The goat from Paphos is climbing again" },
    { name: "parrot",   key: "KeyP", message: "Hello! Hello! The Costa Rican parrot repeats everything" },
    { name: "horse",    key: "KeyH", message: "Neigh! The horse from Colombia is ready to gallop" }
];


// מנגנת את הסאונד של החיה ומפעילה את האנימציה וההודעה
function playSound(animalName) {

    /* אלמנט שלא נלמד בכיתה - new Audio()
       יוצר אובייקט שמע מקובץ, והפונקציה play() מנגנת אותו.
       ככה אפשר להשמיע סאונד ישר מה-JS בלי תגית audio ב-HTML */
    const sound = new Audio("sounds/" + animalName + ".mp3");
    sound.play();

    animateCard(animalName);
    showMessage(animalName);
}


// מוסיפה לכרטיס את הקלאס playing לרגע קצר (העיצוב שלו מוגדר ב-CSS)
function animateCard(animalName) {
    const card = document.getElementById(animalName);
    card.classList.add("playing");

    // אחרי 300 מילי-שניות הכרטיס חוזר למצב רגיל
    setTimeout(function () {
        card.classList.remove("playing");
    }, 300);
}


// מציגה מתחת לחיות את ההודעה של החיה שנלחצה
function showMessage(animalName) {
    const messageBox = document.getElementById("message");

    for (const animal of animals) {
        if (animal.name === animalName) {
            messageBox.innerHTML = animal.message;
        }
    }
}


// לחיצה על חיה
for (const animal of animals) {
    const card = document.getElementById(animal.name);

    card.addEventListener("click", function () {
        playSound(animal.name);
    });
}


// לחיצה על מקש במקלדת
// event.code מחזיר את המקש הפיזי, אז זה עובד גם כשהמקלדת בעברית
document.addEventListener("keydown", function (event) {
    for (const animal of animals) {
        if (event.code === animal.key) {
            playSound(animal.name);
        }
    }
});


// מנגינת רקע- מקווה יש אהדה למזרחית :)
const music = new Audio("sounds/background.mp3");
music.loop = true;
music.volume = 0.3;

const musicBtn = document.getElementById("music-btn");

function startMusic() {
    music.play();
    musicBtn.innerHTML = "Stop Music";
}

function stopMusic() {
    music.pause();
    musicBtn.innerHTML = "Play Music";
}

// הכפתור הפעלה או עצירה של המוזיקה
musicBtn.addEventListener("click", function () {
    if (music.paused) {
        startMusic();
    } else {
        stopMusic();
    }
});


// פונקציה למקרה שהדפדפן יחסום את האפשרות ניגון אוטומטי
window.addEventListener("load", function () {
    music.play().catch(function () {
        document.addEventListener("click", firstClick, { once: true });
        document.addEventListener("keydown", firstClick, { once: true });
    });
});

function firstClick(event) {
    // אם לחצו ישר על כפתור המוזיקה, הוא כבר מטפל בזה לבד
    if (event.target !== musicBtn) {
        startMusic();
    }
}