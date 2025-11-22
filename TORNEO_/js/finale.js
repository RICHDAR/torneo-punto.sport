async function loadFaseFinale() {
    const squadreRes = await fetch("data/squadre.json");
    const finaleRes = await fetch("data/fase_finale.json");

    let squadre = await squadreRes.json();
    let finale = await finaleRes.json();

    function nome(id) {
        let s = squadre.find(x => x.id == id);
        return s ? s.nome : "-";
    }

    // QUARTI
    let qhtml = "";
    finale.quarti.forEach(p => {
        qhtml += `
        <div class="match-card">
            <div class="team">${nome(p.s1)}</div>
            <div class="score">${p.g1} - ${p.g2}</div>
            <div class="team">${nome(p.s2)}</div>
        </div>`;
    });
    document.getElementById("quarti").innerHTML = qhtml;

    // SEMIFINALI
    let shtml = "";
    finale.semifinali.forEach(p => {
        shtml += `
        <div class="match-card">
            <div class="team">${nome(p.s1)}</div>
            <div class="score">${p.g1} - ${p.g2}</div>
            <div class="team">${nome(p.s2)}</div>
        </div>`;
    });
    document.getElementById("semifinali").innerHTML = shtml;

    // TERZO POSTO
    document.getElementById("terzo").innerHTML = `
    <div class="match-card">
        <div class="team">${nome(finale.terzo.s1)}</div>
        <div class="score">${finale.terzo.g1} - ${finale.terzo.g2}</div>
        <div class="team">${nome(finale.terzo.s2)}</div>
    </div>`;

    // FINALE
    document.getElementById("finale").innerHTML = `
    <div class="match-card">
        <div class="team">${nome(finale.finale.s1)}</div>
        <div class="score">${finale.finale.g1} - ${finale.finale.g2}</div>
        <div class="team">${nome(finale.finale.s2)}</div>
    </div>`;
}
