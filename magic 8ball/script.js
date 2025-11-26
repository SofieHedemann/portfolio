// Input
const input = document.querySelector('input');

// Button 
const button = document.querySelector('button')

// Empty paragraph
const magicText = document.querySelector('p')

//H2 this needs to go all houdini 
const header = document.querySelector('h2')

let randomAnswers = ["No", "Yes", "Why would I know?", "Go punch a raccoon", "i hope you get spat on by a llama"]

button.addEventListener('click', () => {
    header.style.display = "none";

    function showcasetext() {
        randomizing = Math.floor(Math.random() * randomAnswers.length);

        let showcase = randomAnswers[randomizing];
        magicText.innerText = showcase;
    }
    showcasetext();
})