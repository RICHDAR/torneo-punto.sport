async function loadClassifica() {
    const squadreRes = await fetch("data/squadre.json");
    const partiteRes = await fetch("data/partite.json");

    let squadre = await squadreRes.json();
    let partite = await partiteRes.json();

    squadre.forEach(s => {
        s.punti = 0;
        s.gf = 0;
        s.gs = 0;
        s.dr = 0;
    });

    partite.forEach(p => {
        if (p.gol1 === "" || p.gol2 === "") return;

        let s1 = squadre.find(s => s.id == p.squadra1);
        let s2 = squadre.find(s => s.id == p.squadra2);

        let g1 = parseInt(p.gol1);
        let g2 = parseInt(p.gol2);

        s1.gf += g1;
        s1.gs += g2;
        s2.gf += g2;
        s2.gs += g1;

        if (g1 > g2) s1.punti += 3;
        else if (g2 > g1) s2.punti += 3;
        else { s1.punti += 1; s2.punti += 1; }
    });

    squadre.forEach(s => s.dr = s.gf - s.gs);

    squadre.sort((a,b) =>
        b.punti - a.punti ||
        b.dr - a.dr ||
        b.gf - a.gf
    );

    let html = "";
    squadre.forEach((s,i) => {
        html += `
        <tr>
            <td class="rank">${i+1}</td>
            <td>${s.nome}</td>
            <td>${s.punti}</td>
            <td>${s.gf}</td>
            <td>${s.gs}</td>
            <td>${s.dr}</td>
        </tr>`;
    });

    document.querySelector("#classifica tbody").innerHTML = html;
}
