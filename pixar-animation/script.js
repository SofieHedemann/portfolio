const img = document.querySelector('img');
const hold = document.querySelector('.holder');
const container = document.querySelector('.imp');

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    if (scrollY <= 100) {
        // container.style.opacity = 0;
        // container.style.backgroundColor = "black";
    } else if (scrollY === 120)  {
        // container.style.opacity = .75;
        // container.style.backgroundColor = "black";
    } else if (scrollY === 140)  {
        // container.style.opacity = .5;
        // container.style.backgroundColor = "black";
    } else {
        // container.style.opacity = .25;
        // container.style.backgroundColor = "black";
    } 
});

const maxOpacity = 0.5; // Set your desired maximum opacity (less than 1)

window.addEventListener('scroll', function() {
  const opacity = Math.min(.9, 0 + window.scrollY / (document.body.scrollHeight - window.innerHeight));
  const limitedOpacity = Math.min(maxOpacity, opacity);

  container.style.opacity = limitedOpacity;
});