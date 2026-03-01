let couleurs = ['rouge', 'vert', 'bleu', 'jaune'], 
cible = "", 
vies = 3;

// 1. Démarrage direct au chargement
window.onload = () => prochainTour();

function jouer(nom) {
    const voix = document.getElementById('son-' + nom);
    if (voix) { voix.pause(); voix.currentTime = 0; voix.play().catch(() => {}); }
}

function prochainTour() {
    if (couleurs.length == 0) return finir("BRAVO ! 🎉");
    cible = couleurs[Math.floor(Math.random() * couleurs.length)];
    jouer(cible); // Audio immédiat
    dessiner();
}

function dessiner() {
    const zone = document.getElementById('boite-aux-formes');
    zone.innerHTML = `<h3>Vies : ${vies}</h3>`;
    
    couleurs.forEach(choix => {
        const div = document.createElement('div');
        div.className = "figure";
        div.style.backgroundColor = (choix=='rouge'?'red':choix=='vert'?'green':choix=='bleu'?'blue':'yellow');
        
        div.onclick = () => {
            if (choix == cible) {
                couleurs = couleurs.filter(i => i !== choix);
                prochainTour();
            } else {
                vies--;
                if (vies <= 0) return finir("PERDU ! ❌");
                couleurs.sort(() => Math.random() - 0.5); // Mélange
                dessiner();
                jouer(cible); // Répète l'audio
            }
        };
        zone.appendChild(div);
    });
}

function finir(msg) {
    document.getElementById('zone-jeu').classList.add('cache');
    document.getElementById('ecran-fin').classList.remove('cache');
    document.getElementById('message-final').innerText = msg;
}