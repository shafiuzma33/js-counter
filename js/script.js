const countDown = document.getElementById('countdown');
const bgImage = document.getElementById('bg-image');

let countdownValue = 10;

// Define specific scale values for each countdown number
const scaleMap = {
  10: 1.0,
  9: 0.95,
  8: 0.9,
  7: 0.85,
  6: 0.8,
  5: 0.75,
  4: 0.7,
  3: 0.65,
  2: 0.6,
  1: 0.55,
  0: 0.5
};

function updateUI() {
  countDown.textContent = countdownValue;

  // Change image based on even/odd
  const imagePath = countdownValue % 2 === 0
    ? './images/image-1.jpg'
    : './images/image-2.jpg';
  bgImage.src = imagePath;

  // Apply scale based on countdown value
  const scaleValue = scaleMap[countdownValue] || 0.5;
  bgImage.style.transform = `translate(-50%, -50%) scale(${scaleValue})`;

  // Also shrink the font size (optional)
  const fontSize = 100 * scaleValue;
  countDown.style.fontSize = `${fontSize}px`;
}

// Start Countdown
updateUI();

const timer = setInterval(() => {
  countdownValue--;

  if (countdownValue < 0) {
    clearInterval(timer);
    return;
  }

  updateUI();
}, 1000);
