async function loadGironi() {
    const res = await fetch("data/squadre.json");
    const squadre = await res.json();

    const gironi = { A: [], B: [], C: [] };

    squadre.forEach(s => gironi[s.girone].push(s));

    let html = "";

    for (let g in gironi) {
        html += `
        <div class="girone-card">
            <h2>Girone ${g}</h2>
            <table>
                ${gironi[g].map(s => `
                    <tr><td>${s.nome}</td></tr>
                `).join("")}
            </table>
        </div>`;
    }

    document.getElementById("gironi").innerHTML = html;
}
