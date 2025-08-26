const fusiones = {
    "proton-electron": {
        resultado: "neutron",
        descripcion: "La fusión de un protón y un electrón forma un neutrón mediante el proceso de captura electrónica.",
        cambios: "El protón (carga positiva) captura un electrón (carga negativa) y se transforma en un neutrón (neutro).",
        componentes: "Protón (uud) + Electrón → Neutrón (udd)",
        formula: "p⁺ + e⁻ → n⁰ + νₑ",
        gif: "gifs/proton_electron.gif"
    },
    "quark-antiquark": {
        resultado: "meson",
        descripcion: "Los quarks y antiquarks se combinan para formar mesones, partículas mediadoras de la fuerza fuerte.",
        cambios: "Un quark y su correspondiente antiquark se aniquilan y crean un nuevo par quark-antiquark que forma el mesón.",
        componentes: "Quark + Antiquark → Mesón (pares quark-antiquark)",
        formula: "q + q̄ → Mesón",
        gif: "gifs/quark_antiquark.gif"
    },
    // ... más fusiones
};

// Función para manejar el formulario
document.getElementById('fusionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const p1 = document.getElementById('particula1').value.toLowerCase().trim();
    const p2 = document.getElementById('particula2').value.toLowerCase().trim();
    
    // Buscar fusión
    const key1 = `${p1}-${p2}`;
    const key2 = `${p2}-${p1}`;
    
    const fusion = fusiones[key1] || fusiones[key2];
    mostrarResultado(fusion, p1, p2);
});

// Función para mostrar resultados
function mostrarResultado(fusion, p1, p2) {
    const resultadoContainer = document.getElementById('resultadoContainer');
    
    if (fusion) {
        resultadoContainer.innerHTML = `
            <div class="result-box">
                <div class="equation">
                    <span class="particle">${p1}</span>
                    <span>+</span>
                    <span class="particle">${p2}</span>
                    <span class="equals">=</span>
                    <span class="particle">${fusion.resultado}</span>
                </div>
                <p class="success-text">¡Fusión exitosa! ${p1} + ${p2} = ${fusion.resultado}</p>
                <div class="formula-box">${fusion.formula}</div>
            </div>
            
            <div class="animation-section">
                <div class="animation-title"><i class="fas fa-film"></i> Visualización de la Fusión</div>
                <div class="gif-container">
                    <img src="${fusion.gif}" alt="Animación de la fusión de partículas">
                </div>
                <p class="caption">Representación animada del proceso de fusión</p>
            </div>
            
            <div class="info-section">
                <div class="info-title"><i class="fas fa-info-circle"></i> ¿Qué ocurre en esta fusión?</div>
                <div class="info-content">${fusion.descripcion}</div>
            </div>
            
            <div class="info-section">
                <div class="info-title"><i class="fas fa-exchange-alt"></i> Cambios en las partículas</div>
                <div class="info-content">${fusion.cambios}</div>
            </div>
            
            <div class="info-section">
                <div class="info-title"><i class="fas fa-puzzle-piece"></i> Componentes involucrados</div>
                <div class="info-content">${fusion.componentes}</div>
            </div>
            
            <div class="btn-group">
                <button onclick="location.reload()"><i class="fas fa-redo icon"></i> NUEVA FUSIÓN</button>
                <button class="btn-secondary" onclick="window.open('https://es.wikipedia.org/wiki/F%C3%ADsica_de_part%C3%ADculas', '_blank')">
                    <i class="fas fa-book icon"></i> SABER MÁS
                </button>
            </div>
        `;
    } else {
        resultadoContainer.innerHTML = `
            <div class="result-box">
                <div class="equation">
                    <span class="particle">${p1}</span>
                    <span>+</span>
                    <span class="particle">${p2}</span>
                    <span class="equals">=</span>
                    <span class="particle">?</span>
                </div>
                <p class="error-text">¡Fusión inestable! ${p1} y ${p2} no producen una partícula conocida</p>
            </div>
            
            <div class="info-section">
                <div class="info-title"><i class="fas fa-info-circle"></i> ¿Qué ocurre en esta fusión?</div>
                <div class="info-content">No se conoce una reacción estable entre estas partículas con la tecnología actual.</div>
            </div>
            
            <div class="btn-group">
                <button onclick="location.reload()"><i class="fas fa-redo icon"></i> NUEVA FUSIÓN</button>
            </div>
        `;
    }
    
    resultadoContainer.style.display = 'block';
    resultadoContainer.scrollIntoView({ behavior: 'smooth' });
}

// Función para autocompletar ejemplos
function setParticles(p1, p2) {
    document.getElementById('particula1').value = p1;
    document.getElementById('particula2').value = p2;
}