let squadre = [];
let partite = [];
let finale = [];

async function adminInit() {
    squadre = await (await fetch("data/squadre.json")).json();
    partite = await (await fetch("data/partite.json")).json();
    finale = await (await fetch("data/fase_finale.json")).json();

    renderPartiteAdmin();
}

/* -------------------------------
   RENDER PARTITE NELL'ADMIN
--------------------------------*/
function renderPartiteAdmin() {
    let html = "";

    partite.forEach(p => {
        const s1 = squadre.find(s => s.id == p.squadra1);
        const s2 = squadre.find(s => s.id == p.squadra2);

        html += `
        <div class="match-card">
            <div class="team">${s1.nome}</div>
            <div class="score" id="score-${p.id}">${p.gol1} - ${p.gol2}</div>
            <div class="team">${s2.nome}</div>

            <button onclick="changeGoal(${p.id}, 1, 1)">+1 ${s1.nome}</button>
            <button onclick="changeGoal(${p.id}, 1, -1)">-1 ${s1.nome}</button>

            <button onclick="changeGoal(${p.id}, 2, 1)">+1 ${s2.nome}</button>
            <button onclick="changeGoal(${p.id}, 2, -1)">-1 ${s2.nome}</button>

            <button onclick="openMarcatori(${p.id}, 1)">Marcatori ${s1.nome}</button>
            <button onclick="openMarcatori(${p.id}, 2)">Marcatori ${s2.nome}</button>
        </div>
        `;
    });

    document.getElementById("matchList").innerHTML = html;
}

/* -------------------------------
   CAMBIO GOL
--------------------------------*/
function changeGoal(id, team, value) {
    let p = partite.find(x => x.id == id);
    if (!p) return;

    if (team === 1) {
        p.gol1 = Math.max(0, parseInt(p.gol1) + value);
    } else {
        p.gol2 = Math.max(0, parseInt(p.gol2) + value);
    }

    document.getElementById(`score-${id}`).textContent = `${p.gol1} - ${p.gol2}`;

    saveLocal();
}

/* -------------------------------
   MENU MARCATORI
--------------------------------*/
function openMarcatori(matchId, teamNum) {
    let p = partite.find(x => x.id == matchId);
    let squadra = squadre.find(s => s.id == (teamNum == 1 ? p.squadra1 : p.squadra2));

    let menu = `
    SELEZIONA MARCATORE:\n
    ${squadra.giocatori.map((g,i)=> `${i+1}) ${g}`).join("\n")}
    `;

    let scelta = parseInt(prompt(menu));

    if (!scelta || scelta < 1 || scelta > squadra.giocatori.length) return;

    let giocatore = squadra.giocatori[scelta - 1];

    if (teamNum === 1) p.marcatori1.push(giocatore);
    else p.marcatori2.push(giocatore);

    alert("Marcatore aggiunto!");

    saveLocal();
}

/* -------------------------------
   SALVATAGGIO LOCALE
--------------------------------*/
function saveLocal() {
    localStorage.setItem("partite", JSON.stringify(partite));
    localStorage.setItem("finale", JSON.stringify(finale));
}

/* -------------------------------
   CALCOLO QUARTI AUTOMATICO
--------------------------------*/
function generaQuarti() {
    // Prende le classifiche
    let classifica = [...squadre];

    // Reset punteggi
    classifica.forEach(s => {
        s.punti = 0;
        s.gf = 0; s.gs = 0; s.dr = 0;
    });

    partite.forEach(p => {
        let s1 = classifica.find(x => x.id == p.squadra1);
        let s2 = classifica.find(x => x.id == p.squadra2);

        let g1 = parseInt(p.gol1);
        let g2 = parseInt(p.gol2);

        s1.gf += g1; s1.gs += g2;
        s2.gf += g2; s2.gs += g1;

        if (g1 > g2) s1.punti += 3;
        else if (g2 > g1) s2.punti += 3;
        else { s1.punti++; s2.punti++; }
    });

    classifica.forEach(s => s.dr = s.gf - s.gs);

    classifica.sort((a,b)=>
        b.punti - a.punti ||
        b.dr - a.dr ||
        b.gf - a.gf
    );

    // Migliori 8 → quarti
    let top8 = classifica.slice(0,8);

    finale.quarti = [
        { id:1, s1: top8[0].id, s2: top8[7].id, g1:"", g2:"", marcatori1:[], marcatori2:[] },
        { id:2, s1: top8[1].id, s2: top8[6].id, g1:"", g2:"", marcatori1:[], marcatori2:[] },
        { id:3, s1: top8[2].id, s2: top8[5].id, g1:"", g2:"", marcatori1:[], marcatori2:[] },
        { id:4, s1: top8[3].id, s2: top8[4].id, g1:"", g2:"", marcatori1:[], marcatori2:[] }
    ];

    alert("Quarti generati!");

    saveLocal();
}
