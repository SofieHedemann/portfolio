const mainSparkle = document.querySelector('.main-sparkle');

document.addEventListener('mousemove', (e) => {
  // Move the main sparkle
  mainSparkle.style.left = e.pageX + 'px';
  mainSparkle.style.top = e.pageY + 'px';

  // Create trail sparkles
  const trail = document.createElement('div');
  trail.classList.add('sparkle-trail');
  trail.textContent = '✦';
  trail.style.left = e.pageX + 'px';
  trail.style.top = e.pageY + 'px';

  document.body.appendChild(trail);

  // Remove trail after fade
  setTimeout(() => trail.remove(), 700);
});
