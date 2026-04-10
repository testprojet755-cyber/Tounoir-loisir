// =========================
// LISTE DES PARTICIPANTS
// =========================

// Tableau contenant tous les participants
let participants = [];

// Tableau contenant tous les duels
let duels = [];


// --- RECUPERATION DES ELEMENTS HTML ---

const inputParticipant = document.getElementById('participant-name'); // Champ de saisie
const btnAddParticipant = document.getElementById('add-participant'); // Bouton ajouter
const btnAutoAdd = document.getElementById('auto-add'); // Bouton ajout automatique
const btnGeneratePlayers = document.getElementById('generate-players'); // Générer pseudos
const btnResetTournament = document.getElementById('reset-tournament'); // Reset tournoi
const ulParticipants = document.getElementById('participants-list'); // Liste HTML


// =========================
// AJOUT D’UN PARTICIPANT
// =========================

btnAddParticipant.addEventListener('click', () => {
    const name = inputParticipant.value.trim(); // Supprime les espaces inutiles

    if (name !== '') { // Vérifie que le champ n’est pas vide
        participants.push(name); // Ajoute au tableau
        inputParticipant.value = ''; // Réinitialise le champ
        renderParticipants(); // Met à jour l'affichage
    }
});


// =========================
// AJOUT AUTOMATIQUE (LISTE)
// =========================

btnAutoAdd.addEventListener('click', () => {
    const list = prompt("Colle ici la liste des participants (un nom par ligne) :");

    if (!list) return; // Si annulé → stop

    const names = list
        .split('\n') // Sépare chaque ligne
        .map(n => n.trim()) // Nettoie chaque nom
        .filter(n => n !== ''); // Supprime les lignes vides

    participants.push(...names); // Ajoute tous les noms
    renderParticipants();
});


// =========================
// GENERATEUR DE PSEUDOS
// =========================

// Fonction qui génère un pseudo aléatoire
function generateRandomPseudo() {

    // Liste d’adjectifs
    const adjectives = [
        "Shadow", "Neon", "Cyber", "Dark", "Silent", "Rapid", "Electric",
        "Frozen", "Wild", "Atomic", "Mystic", "Golden", "Crimson", "Silver",
        "Turbo", "Ultra", "Mega", "Hyper", "Stealth", "Phantom"
    ];

    // Liste de noms
    const nouns = [
        "Wolf", "Tiger", "Dragon", "Storm", "Falcon", "Ghost", "Ninja",
        "Viper", "Knight", "Rider", "Eagle", "Panther", "Wizard", "Samurai",
        "Hunter", "Phoenix", "Reaper", "Golem", "Byte"
    ];

    const number = Math.floor(Math.random() * 999); // Nombre aléatoire

    // Construction du pseudo
    return (
        adjectives[Math.floor(Math.random() * adjectives.length)] +
        nouns[Math.floor(Math.random() * nouns.length)] +
        number
    );
}


// Remplacer tous les noms par des pseudos
btnGeneratePlayers.addEventListener('click', () => {

    if (participants.length === 0) {
        alert("Ajoute d'abord des participants avant de générer des pseudos !");
        return;
    }

    let newList = [];
    let used = new Set(); // Pour éviter les doublons

    participants.forEach(() => {
        let pseudo;

        // Génère jusqu'à obtenir un pseudo unique
        do {
            pseudo = generateRandomPseudo();
        } while (used.has(pseudo));

        used.add(pseudo);
        newList.push(pseudo);
    });

    participants = newList; // Remplace la liste
    renderParticipants();
});


// =========================
// SUPPRESSION PARTICIPANT
// =========================

function deletePlayer(index) {
    participants.splice(index, 1); // Supprime selon index
    renderParticipants();
}


// =========================
// AFFICHAGE PARTICIPANTS
// =========================

function renderParticipants() {

    ulParticipants.innerHTML = ''; // Vide la liste

    participants.forEach((p, index) => {

        const li = document.createElement('li');

        // Affichage + bouton supprimer
        li.innerHTML = `
            ${index + 1} - ${p}
            <button class="delete-btn" data-index="${index}">❌</button>
        `;

        ulParticipants.appendChild(li);
    });

    // Ajoute les événements sur les boutons supprimer
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            deletePlayer(e.target.dataset.index);
        });
    });
}


// =========================
// RESET DU TOURNOI
// =========================

btnResetTournament.addEventListener('click', () => {

    if (!confirm("Voulez-vous vraiment réinitialiser tout le tournoi ?")) return;

    participants = []; // Vide participants
    duels = []; // Vide duels

    document.getElementById('ranking-body').innerHTML = "";
    document.getElementById('txt-preview').textContent = "";

    renderParticipants();
    renderDuels();

    alert("Tournoi réinitialisé !");
});


// =========================
// GENERATION DES DUELS
// =========================

const btnGenerateDuels = document.getElementById('generate-duels');
const duelsTableBody = document.querySelector('#duels-table tbody');

btnGenerateDuels.addEventListener('click', () => {

    const team1Size = parseInt(document.getElementById('team1-size').value);
    const team2Size = parseInt(document.getElementById('team2-size').value);

    // Vérifie s'il y a assez de joueurs
    if (participants.length < team1Size + team2Size) {
        alert("Pas assez de participants !");
        return;
    }

    // Mélange aléatoire
    let shuffled = [...participants].sort(() => Math.random() - 0.5);

    // Création des équipes
    const team1 = shuffled.slice(0, team1Size);
    const team2 = shuffled.slice(team1Size, team1Size + team2Size);

    // Création du duel
    duels.push({
        team1,
        team2,
        score1: 0,
        score2: 0
    });

    renderDuels();
});


// =========================
// AFFICHAGE DES DUELS
// =========================

function deleteDuel(index) {
    duels.splice(index, 1);
    renderDuels();
}

function renderDuels() {

    duelsTableBody.innerHTML = '';

    duels.forEach((duel, index) => {

        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${duel.team1.join(", ")}</td>
            <td><input type="number" min="0" class="score1" data-index="${index}" value="${duel.score1}"></td>

            <td class="separator"></td>

            <td>${duel.team2.join(", ")}</td>
            <td><input type="number" min="0" class="score2" data-index="${index}" value="${duel.score2}"></td>

            <td><button class="delete-duel" data-index="${index}">❌</button></td>
        `;

        duelsTableBody.appendChild(tr);
    });

    // Mise à jour score équipe 1
    document.querySelectorAll('.score1').forEach(input => {
        input.addEventListener('input', e => {
            duels[e.target.dataset.index].score1 = Number(e.target.value || 0);
        });
    });

    // Mise à jour score équipe 2
    document.querySelectorAll('.score2').forEach(input => {
        input.addEventListener('input', e => {
            duels[e.target.dataset.index].score2 = Number(e.target.value || 0);
        });
    });

    // Suppression duel
    document.querySelectorAll('.delete-duel').forEach(btn => {
        btn.addEventListener('click', e => {
            deleteDuel(e.target.dataset.index);
        });
    });
}


// =========================
// SAUVEGARDE
// =========================

document.getElementById('save-results').addEventListener('click', () => {
    alert('Résultats enregistrés.'); // Simulation sauvegarde
});


// =========================
// CLASSEMENT
// =========================

const rankingBody = document.getElementById('ranking-body');
const btnComputeRanking = document.getElementById('compute-ranking');

btnComputeRanking.addEventListener('click', () => {

    // Initialisation des scores
    const teamScores = {
        'Équipe 1': { name: 'Équipe 1', players: new Set(), points: 0 },
        'Équipe 2': { name: 'Équipe 2', players: new Set(), points: 0 }
    };

    duels.forEach((duel) => {

        let pointsTeam1 = 0;
        let pointsTeam2 = 0;

        // Attribution des points
        if (duel.score1 > duel.score2) pointsTeam1 = 3;
        else if (duel.score2 > duel.score1) pointsTeam2 = 3;
        else pointsTeam1 = pointsTeam2 = 1;

        teamScores['Équipe 1'].points += pointsTeam1;
        teamScores['Équipe 2'].points += pointsTeam2;

        // Ajout des joueurs
        duel.team1.forEach(p => teamScores['Équipe 1'].players.add(p));
        duel.team2.forEach(p => teamScores['Équipe 2'].players.add(p));
    });

    // Transformation + tri
    const scoresArray = Object.values(teamScores)
        .map(team => ({
            name: team.name,
            players: Array.from(team.players),
            points: team.points
        }))
        .sort((a, b) => b.points - a.points);

    rankingBody.innerHTML = "";

    // Affichage
    scoresArray.forEach(team => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${team.name}</td>
            <td>${team.players.join(", ")}</td>
            <td>${team.points}</td>
        `;
        rankingBody.appendChild(tr);
    });
});


// =========================
// EXPORT TXT
// =========================

const btnGenerateTxt = document.getElementById('generate-txt');
const btnEditTxt = document.getElementById('edit-txt');
const txtPreview = document.getElementById('txt-preview');
const btnDownloadTxt = document.getElementById('download-txt');

btnGenerateTxt.addEventListener('click', () => {

    const dateStr = new Date().toLocaleString('fr-FR'); // Date actuelle

    // (Recalcul du classement)
    const teamScores = {
        'Équipe 1': { name: 'Équipe 1', players: new Set(), points: 0 },
        'Équipe 2': { name: 'Équipe 2', players: new Set(), points: 0 }
    };

    duels.forEach((duel) => {

        let pointsTeam1 = 0;
        let pointsTeam2 = 0;

        if (duel.score1 > duel.score2) pointsTeam1 = 3;
        else if (duel.score2 > duel.score1) pointsTeam2 = 3;
        else pointsTeam1 = pointsTeam2 = 1;

        teamScores['Équipe 1'].points += pointsTeam1;
        teamScores['Équipe 2'].points += pointsTeam2;

        duel.team1.forEach(p => teamScores['Équipe 1'].players.add(p));
        duel.team2.forEach(p => teamScores['Équipe 2'].players.add(p));
    });

    const scoresArray = Object.values(teamScores)
        .map(team => ({
            name: team.name,
            players: Array.from(team.players),
            points: team.points
        }))
        .sort((a, b) => b.points - a.points);

    // Création texte classement
    const classementStr = scoresArray
        .map(team => `${team.name} (${team.players.join(", ")}) : ${team.points} pts`)
        .join('\n');

    // Détails des duels
    const duelsStr = duels.map((d, i) => {
        return `Duel ${i + 1} :
  ${d.team1.join(" + ")}  (${d.score1})
  VS
  ${d.team2.join(" + ")}  (${d.score2})`;
    }).join('\n\n');

    // Texte final
    const txtContent =
        `Date : ${dateStr}\n\n` +
        `=== CLASSEMENT DES ÉQUIPES ===\n` +
        `${classementStr}\n\n` +
        `=== DETAILS DES DUELS ===\n` +
        `${duelsStr}\n`;

    txtPreview.textContent = txtContent;
    txtPreview.dataset.content = txtContent;
});


// Modification du texte
btnEditTxt.addEventListener('click', () => {

    const currentText = txtPreview.textContent;

    const newText = prompt("Modifie le contenu TXT :", currentText);

    if (newText !== null) {
        txtPreview.textContent = newText;
        txtPreview.dataset.content = newText;
    }
});


// Téléchargement du fichier
btnDownloadTxt.addEventListener('click', () => {

    const content = txtPreview.dataset.content || '';

    if (!content) {
        alert('Génère d’abord le contenu TXT.');
        return;
    }

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'tournoi_equipes.txt';

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url); // Libère la mémoire
});