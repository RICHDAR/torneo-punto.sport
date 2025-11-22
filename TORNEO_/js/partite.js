async function loadMatches() {
    const squadreRes = await fetch("data/squadre.json");
    const partiteRes = await fetch("data/partite.json");

    let squadre = await squadreRes.json();
    let partite = await partiteRes.json();

    let html = "";

    partite
        .filter(p => p.fase === "gironi")
        .forEach(p => {
            const s1 = squadre.find(s => s.id == p.squadra1).nome;
            const s2 = squadre.find(s => s.id == p.squadra2).nome;

            html += `
            <div class="match-card">
                <div class="team">${s1}</div>
                <div class="score">${p.gol1} - ${p.gol2}</div>
                <div class="team">${s2}</div>
            </div>
            `;
        });

    document.getElementById("match-container").innerHTML = html;
}
