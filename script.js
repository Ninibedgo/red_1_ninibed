// ================== NAVEGACIÓN ==================
const sections = {
    home: document.getElementById('home'),
    topic: document.getElementById('topic'),
    quiz: document.getElementById('quiz'),
    doc: document.getElementById('doc')
};

function showSection(sectionId) {
    for (const key in sections) {
        sections[key].style.display = (key === sectionId) ? 'block' : 'none';
    }
}

document.getElementById('nav-home').addEventListener('click', () => showSection('home'));
document.getElementById('nav-topic').addEventListener('click', () => showSection('topic'));
document.getElementById('nav-quiz').addEventListener('click', () => showSection('quiz'));
document.getElementById('nav-doc').addEventListener('click', () => showSection('doc'));
document.getElementById('go-topic').addEventListener('click', () => showSection('topic'));

// ================== CONTRASTE ==================
const contrastBtn = document.getElementById('contrastToggle');
contrastBtn.addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
    const pressed = contrastBtn.getAttribute('aria-pressed') === 'true';
    contrastBtn.setAttribute('aria-pressed', String(!pressed));
});

// ================== TEXTO A VOZ ==================
let ttsActive = false;  // Control del estado del lector
const ttsBtn = document.getElementById('ttsToggle');

function speakVisibleSection() {
    const visibleSection = Object.values(sections).find(sec => sec.style.display === 'block');
    if (!visibleSection) return;

    const text = visibleSection.innerText;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    speechSynthesis.cancel(); // Detener cualquier lectura anterior
    if(ttsActive) speechSynthesis.speak(utterance);
}

// Botón para activar/desactivar TTS
ttsBtn.addEventListener('click', () => {
    ttsActive = !ttsActive;
    ttsBtn.textContent = ttsActive ? 'Desactivar TTS' : 'Activar TTS';
    if(ttsActive) speakVisibleSection();
});

// También se puede usar con Shift + V
document.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.key.toLowerCase() === 'v') {
        ttsActive = true;
        speakVisibleSection();
    }
});

// ================== RUTAS DE APRENDIZAJE ==================
const routeContent = document.getElementById('route-content');

document.getElementById('btn-visual').addEventListener('click', () => {
    routeContent.innerHTML = `
    <iframe width="560" height="315" 
        src="https://www.youtube.com/embed/Og6C1HyeaBs?si=3VTlV8gFxl-oOF1B" 
        title="YouTube video player" frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowfullscreen>
    </iframe>`;
});

document.getElementById('btn-audio').addEventListener('click', () => {
    routeContent.innerHTML = `
    <iframe src="https://open.spotify.com/embed/show/7FJVbqbHBmKiQfNEPC6ZPP" 
        width="300" height="380" frameborder="0" allowtransparency="true" allow="encrypted-media">
    </iframe>`;
});

document.getElementById('btn-practice').addEventListener('click', () => {
    routeContent.innerHTML = `
    <iframe src="https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_es.html"
        width="800" height="600" allowfullscreen>
    </iframe>`;
});

// ================== CUESTIONARIO ==================
const quizItems = document.querySelectorAll('.quiz-item');
const submitBtn = document.getElementById('submit-quiz');
const resetBtn = document.getElementById('reset-quiz');
const feedback = document.getElementById('quiz-feedback');

quizItems.forEach(item => {
    const options = item.querySelectorAll('.option');
    options.forEach(option => {
        option.addEventListener('click', () => {
            options.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
        });
    });
});

submitBtn.addEventListener('click', () => {
    let score = 0;
    quizItems.forEach(item => {
        const selected = item.querySelector('.option.selected');
        if (selected && selected.dataset.correct === 'true') score++;
    });
    feedback.style.display = 'block';
    feedback.innerHTML = `Tu puntaje es: ${score} de ${quizItems.length}`;
});

resetBtn.addEventListener('click', () => {
    quizItems.forEach(item => {
        const options = item.querySelectorAll('.option');
        options.forEach(opt => opt.classList.remove('selected'));
    });
    feedback.style.display = 'none';
    feedback.innerHTML = '';
});
