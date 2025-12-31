const envelopeWrapper = document.querySelector('.envelope-wrapper');
const controls = document.getElementById('controls');
let currentPage = 1;
const totalPages = 3;

envelopeWrapper.addEventListener('click', () => {
    if (!envelopeWrapper.classList.contains('open')) {
        envelopeWrapper.classList.add('open');
        setTimeout(() => {
            controls.classList.add('show');
        }, 600);
    }
});

function changePage(step, event) {
    event.stopPropagation();
    const next = currentPage + step;
    if (next >= 1 && next <= totalPages) {
        document.getElementById(`p${currentPage}`).classList.remove('active');
        currentPage = next;
        document.getElementById(`p${currentPage}`).classList.add('active');
    }
    document.getElementById('prevBtn').disabled = (currentPage === 1);
    document.getElementById('nextBtn').disabled = (currentPage === totalPages);
}

function closeCycle(event) {
    event.stopPropagation();
    document.body.style.transition = "opacity 2.5s ease";
    document.body.style.opacity = "0";
    
    setTimeout(() => {
        // 3. Mensaje centrado vertical y horizontalmente
        document.body.style.display = "flex";
        document.body.style.justifyContent = "center";
        document.body.style.alignItems = "center";
        document.body.style.height = "100vh";
        
        document.body.innerHTML = `
            <div style="color: white; text-align: center; font-family: sans-serif;">
                <h1>Ciclo Cerrado.</h1>
                <p>Es hora de empezar de nuevo.</p>
            </div>
        `;
        document.body.style.opacity = "1";
    }, 2500);
}