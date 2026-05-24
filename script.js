
const containerEl = document.querySelector(".container");

const careers = ["Youtuber", "Web Developer", "Freelancer", "Instructor"];

let careerIndex = 0;
let characterIndex = 0;

updateText();
setInterval(updateText, 400);

function updateText() {
    characterIndex++;

    const career = careers[careerIndex];
    const article = /^[aeiou]/i.test(career) ? "an" : "a";

    containerEl.innerHTML = `<h1>I am ${article} ${career.slice(0, characterIndex)}</h1>`;

    if (characterIndex === career.length) {
        characterIndex = 0;
        careerIndex = (careerIndex + 1) % careers.length;
    }
}


