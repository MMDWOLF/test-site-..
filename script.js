document.querySelectorAll('.text-card').forEach(card => {
  card.addEventListener('click', () => {
    alert('شما روی کادر کلیک کردید: ' + (card.querySelector('h3')?.innerText || ''));
  });
});

const form = document.getElementById('feedbackForm');
form.addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value;
  const message = document.getElementById('message').value;
  const result = document.getElementById('feedbackResult');
  result.innerText = `ممنون ${name}! نظر شما ثبت شد: "${message}"`;
  form.reset();
});
