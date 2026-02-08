const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.getElementById("card");

// Make NO run away
noBtn.addEventListener("mouseenter", () => {
  const cardRect = card.getBoundingClientRect();

  const maxX = cardRect.width - noBtn.offsetWidth;
  const maxY = cardRect.height - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});

// YES clicked
yesBtn.addEventListener("click", () => {
  card.innerHTML = `
    <div class="cat">🐱💖</div>
    <h1>YAAHHOOOOOO!! 🎉</h1>
    <img 
      src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExa2ZjNmZsc3NhaGY4anVvMW51cjJmZTN2YzBmMTVzeHhidzNhejFpdiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/HHzBaXsra2MHciRNQr/giphy.gif"
      style="width:300px; border-radius:15px; margin-top:15px;"
    >
  `;
});
