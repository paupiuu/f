
document.addEventListener("DOMContentLoaded", () => {

    const contenidor = document.getElementById("contenidor-targetes");
    const titolEl = document.getElementById("titol-apartat");
    const subtitolEl = document.getElementById("subtitol-apartat");
    const botons = document.querySelectorAll(".tab-btn");

    const ESTRUCTURA = {

        // APARTAT 1: AIXÍ SOC JO
        apartat1: {
            titol: "La meva vida",
            subtitol: "Dimecres 9/12 — Formació i Orientació Laboral",

            targetes: [
                { clau: "t01", num: "01", pregunta: "Qui sóc?", icona: "fa-user" },
                { clau: "t02", num: "02", pregunta: "Com sóc jo?", icona: "fa-fingerprint" },
                { clau: "t03", num: "03", pregunta: "Com és la meva família?", icona: "fa-house-chimney" },
                { clau: "t04", num: "04", pregunta: "Què m’agrada i què em fa feliç?", icona: "fa-heart" },
                { clau: "t05", num: "05", pregunta: "Què et motiva?", icona: "fa-bullseye" },
                { clau: "t06", num: "06", pregunta: "Què no et motiva?", icona: "fa-ban" },
                { clau: "t07", num: "07", pregunta: "Què vull fer?", icona: "fa-compass" },
                { clau: "t08", num: "08", pregunta: "Quins coneixements tinc?", icona: "fa-book" },
                { clau: "t09", num: "09", pregunta: "Quines professions m’agraden?", icona: "fa-briefcase" },
                { clau: "t10", num: "10", pregunta: "Quins coneixements necessito per treballar i estudiar?", icona: "fa-graduation-cap" },
                { clau: "t11", num: "11", pregunta: "Soc creatiu?", icona: "fa-lightbulb" },
                { clau: "t12", num: "12", pregunta: "Tinc capacitat de comunicació?", icona: "fa-comments" },
                { clau: "t13", num: "13", pregunta: "Tinc capacitat de negociació?", icona: "fa-handshake" },
                { clau: "t14", num: "14", pregunta: "Com resolc els conflictes?", icona: "fa-scale-balanced" }
            ]
        },

        // APARTAT 2: ELS MEUS TALENTS
        apartat2: {
            titol: "Els meus talents",
            subtitol: "Divendres 11/12 — El que sabem i el que anem a descobrir",

            targetes: [
                { clau: "talent01", num: "01", pregunta: "Com soc?", pista: "Personalitat, aptituds i caràcter", icona: "fa-star" },
                { clau: "talent02", num: "02", pregunta: "Què sé fer bé? Què vull aprendre?", pista: "Destreses, habilitats a adquirir i reconeixements", icona: "fa-hammer" },
                { clau: "talent03", num: "03", pregunta: "Què és important per a mi?", pista: "Aspiracions, persones, entorn, objectius i rutines", icona: "fa-gem" },
                { clau: "talent04", num: "04", pregunta: "Què m'agrada fer?", pista: "Gustos, passions, aficions i oci", icona: "fa-bicycle" }
            ]
        },

        // APARTAT 3: RESULTATS DELS TESTS
        apartat3: {
            titol: "Els resultats dels tests",
            subtitol: "Divendres 11/12 — Descobrim els nostres interessos professionals",

            targetes: [
                {
                    clau: "testPreparats",
                    num: "TEST 01",
                    pregunta: "Test d'orientació Preparats.cat",
                    icona: "fa-chart-pie",
                    imatge: "imatge1.jpg",
                    descripcio: "Resultats del test d'orientació de Preparats.cat."
                },
                {
                    clau: "testEducaweb",
                    num: "TEST 02",
                    pregunta: "Interessos professionals Educaweb",
                    icona: "fa-chart-pie",
                    imatge: "imatge2.jpg",
                    descripcio: "Resultats del test d'interessos professionals d'Educaweb."
                }
            ]
        },

        // APARTAT 4: ELS MEUS VALORS
        apartat4: {
            titol: "Els meus valors",
            subtitol: "Dimecres 16/12 — Quins valors em defineixen?",

            targetes: [
                { clau: "valor01", num: "VALOR 01", pregunta: "El meu primer valor", pista: "Definició i exemple personal", icona: "fa-heart" },
                { clau: "valor02", num: "VALOR 02", pregunta: "El meu segon valor", pista: "Definició i exemple personal", icona: "fa-star" },
                { clau: "valor03", num: "VALOR 03", pregunta: "El meu tercer valor", pista: "Definició i exemple personal", icona: "fa-handshake" },
                { clau: "valor04", num: "VALOR 04", pregunta: "El meu quart valor", pista: "Definició i exemple personal", icona: "fa-shield-heart" },
                { clau: "valor05", num: "VALOR 05", pregunta: "El meu cinquè valor", pista: "Definició i exemple personal", icona: "fa-people-group" }
            ]
        },

        // APARTAT 5: EL MEU FUTUR
        apartat5: {
            titol: "El meu futur",
            subtitol: "Divendres 18/12 — Quin futur vull tenir?",

            targetes: [
                { clau: "somnis", num: "01", pregunta: "Els meus somnis", pista: "Què m'agradaria aconseguir a la vida?", icona: "fa-cloud" },
                { clau: "objectiusPersonals", num: "02", pregunta: "Objectius personals", pista: "Quines coses vull millorar o aconseguir personalment?", icona: "fa-bullseye" },
                { clau: "objectiusAcademics", num: "03", pregunta: "Objectius acadèmics i professionals", pista: "Què vull estudiar i en què m'agradaria treballar?", icona: "fa-graduation-cap" },
                { clau: "aconseguir", num: "04", pregunta: "Què vull aconseguir?", pista: "Com m'imagino el meu futur?", icona: "fa-flag-checkered" }
            ]
        },

        // APARTAT 6: EL MEU DAFO
        apartat6: {
            titol: "El meu DAFO",
            subtitol: "Divendres 18/12 — Coneixent-me millor",

            targetes: [
                { clau: "queEsDafo", num: "01", pregunta: "En què consisteix el DAFO?", pista: "Explicació del concepte", icona: "fa-circle-question" },
                { clau: "importanciaDafo", num: "02", pregunta: "Per què és important?", pista: "Per què ens ajuda conèixer el nostre DAFO?", icona: "fa-lightbulb" },
                { clau: "fortaleses", num: "03", pregunta: "Fortaleses", pista: "Aspectes interns positius: què faig bé?", icona: "fa-trophy" },
                { clau: "debilitats", num: "04", pregunta: "Debilitats", pista: "Aspectes interns que puc millorar", icona: "fa-arrow-trend-down" },
                { clau: "oportunitats", num: "05", pregunta: "Oportunitats", pista: "Factors externs que em poden ajudar", icona: "fa-door-open" },
                { clau: "amenaces", num: "06", pregunta: "Amenaces", pista: "Factors externs que em poden dificultar els objectius", icona: "fa-triangle-exclamation" }
            ]
        },

        // APARTAT 7: REFLEXIÓ PERSONAL FINAL
        apartat7: {
            titol: "Reflexió personal final",
            subtitol: "Divendres 18/12 — Una reflexió sobre el meu projecte personal",

            targetes: [
                {
                    clau: "reflexioFinal",
                    num: "REFLEXIÓ FINAL",
                    pregunta: "Què he après sobre mi mateix?",
                    pista: "Escriu una reflexió personal d'un mínim de 5 línies.",
                    icona: "fa-pen-to-square",
                    llarga: true
                }
            ]
        }
    };


    // FUNCIÓ PER MOSTRAR CADA APARTAT
    function mostrarApartat(idApartat) {

        const info = ESTRUCTURA[idApartat];

        const textos = (
            typeof RESPOSTES !== "undefined" && RESPOSTES[idApartat]
        ) ? RESPOSTES[idApartat] : {};

        if (!info) return;

        titolEl.textContent = info.titol;
        subtitolEl.textContent = info.subtitol;

        contenidor.innerHTML = info.targetes.map(t => `

            <article class="card ${t.llarga ? 'reflexio-llarga' : ''}">

                <div class="card-header">

                    <div>
                        <span class="card-number">${t.num}</span>

                        <h2 class="card-title">${t.pregunta}</h2>

                        ${t.pista ? `
                            <p class="card-hint">${t.pista}</p>
                        ` : ""}
                    </div>

                    <div class="symbol-display">
                        <i class="fa-solid ${t.icona}"></i>
                    </div>

                </div>

                ${textos[t.clau] ? `
                    <p class="card-answer">${textos[t.clau]}</p>
                ` : ""}

                ${t.descripcio ? `
                    <p class="descripcio-test">${t.descripcio}</p>
                ` : ""}

                ${t.imatge ? `

                    <a
                        class="resultat-foto"
                        href="${t.imatge}"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Fes clic per obrir la imatge completament"
                    >

                        <img
                            src="${t.imatge}"
                            alt="Resultat de l'enquesta"
                            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                        >

                        <div class="foto-buida">
                            <i class="fa-solid fa-image"></i>
                            <span>Imatge del resultat de l'enquesta</span>
                        </div>

                        <div class="missatge-foto">
                            Fes clic per obrir la imatge completament
                        </div>

                    </a>

                ` : ""}

            </article>

        `).join("");
    }


    // CANVIAR D'APARTAT
    botons.forEach(btn => {

        btn.addEventListener("click", (e) => {

            e.preventDefault();

            botons.forEach(b => b.classList.remove("active"));

            btn.classList.add("active");

            mostrarApartat(btn.getAttribute("data-tab"));

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    });


    // CARREGAR EL PRIMER APARTAT
    mostrarApartat("apartat1");

});
