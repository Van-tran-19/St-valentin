const btnLove = document.getElementById('btn-love');
const btnOui = document.getElementById('btn-oui');
const btnNon = document.getElementById('btn-non');

const text0 = document.getElementById('text-reveal');
const text1 = document.getElementById('text-reveal-1');
const text2 = document.getElementById('text-reveal-2');

btnLove.addEventListener('click', function(){
    text0.classList.add('show');
    this.classList.add('hidden'); 
    this.style.display = 'none';
    btnOui.classList.remove('hidden')
    btnNon.classList.remove('hidden')
});

btnOui.addEventListener('click', function() {
    text0.classList.remove('show');
    text2.classList.remove('show');
    text1.classList.add('show');
    
    // Explosion de coeurs
    for(let i = 0; i < 50; i++) {
        setTimeout(createHeart, i * 100);
    }
});

btnNon.addEventListener('mouseover', moveButton);
btnNon.addEventListener('click', moveButton);

function moveButton() {
    const x = Math.random() * (window.innerWidth - this.offsetWidth);
    const y = Math.random() * (window.innerHeight - this.offsetHeight);
    this.style.position = 'absolute';
    this.style.left = x + 'px';
    this.style.top = y + 'px';
    
    text2.classList.add('show'); // Affiche le message "mauvais choix"
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    
    document.getElementById('hearts-container').appendChild(heart);
    
    setTimeout(() => { heart.remove(); }, 5000);
}
setInterval(createHeart, 1000);