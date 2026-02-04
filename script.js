const casos = [
    { texto: "1. El hielo se derrite al sol.", tipo: "fisico" },
    { texto: "2. La madera se quema en una hoguera.", tipo: "quimico" },
    { texto: "3. El azúcar se disuelve en agua.", tipo: "fisico" },
    { texto: "4. Una manzana cortada se oxida.", tipo: "quimico" },
    { texto: "5. El vidrio se rompe al caer.", tipo: "fisico" },
    { texto: "6. La leche se agria.", tipo: "quimico" },
    { texto: "7. El chocolate se derrite.", tipo: "fisico" },
    { texto: "8. El hierro se oxida.", tipo: "quimico" },
    { texto: "9. El agua hierve y se convierte en vapor.", tipo: "fisico" },
    { texto: "10. Un huevo se cocina.", tipo: "quimico" },
    { texto: "11. Se congela el agua en el congelador.", tipo: "fisico" },
    { texto: "12. Se forma moho en el pan.", tipo: "quimico" },
    { texto: "13. Se corta un trozo de papel.", tipo: "fisico" },
    { texto: "14. Se oxida una bicicleta vieja.", tipo: "quimico" },
    { texto: "15. Se derrite una vela apagada.", tipo: "fisico" },
    { texto: "16. Una vela encendida produce humo.", tipo: "quimico" },
    { texto: "17. Se mezcla arena con agua.", tipo: "fisico" },
    { texto: "18. Se digieren los alimentos.", tipo: "quimico" },
    { texto: "19. Se evapora colonia del frasco.", tipo: "fisico" },
    { texto: "20. Se corrompe la carne fuera de la nevera.", tipo: "quimico" },
    { texto: "21. Se derrite mantequilla en una sartén.", tipo: "fisico" },
    { texto: "22. Se queman hojas secas.", tipo: "quimico" },
    { texto: "23. Se rompe una botella de plástico.", tipo: "fisico" },
    { texto: "24. Se oxida un clavo mojado.", tipo: "quimico" },
    { texto: "25. Se congela el jugo en cubitos.", tipo: "fisico" }
];

let indice = 0;
let aciertos = 0;

function mostrarCaso() {
    const caso = casos[indice];

    document.getElementById("casoActual").innerHTML = `
        ${caso.texto}<br><br>
        <button id="btnFisico" class="fisico" onclick="responder('fisico')">Físico</button>
        <button id="btnQuimico" class="quimico" onclick="responder('quimico')">Químico</button>
    `;

    document.getElementById("feedback").innerHTML = "";
    document.getElementById("siguiente").style.display = "none";
}

function responder(respuesta) {
    const correcto = casos[indice].tipo;
    const feedback = document.getElementById("feedback");

    if (respuesta === correcto) {
        aciertos++;
        feedback.innerHTML = "<span class='correcto'>✔ Correcto</span>";
        document.getElementById("siguiente").style.display = "block";

        // Desactivar ambos botones
        document.getElementById("btnFisico").disabled = true;
        document.getElementById("btnQuimico").disabled = true;

    } else {
        feedback.innerHTML = "<span class='incorrecto'>✘ Incorrecto. Intenta otra vez.</span>";

        // Desactivar solo el botón fallado
        if (respuesta === "fisico") {
            document.getElementById("btnFisico").disabled = true;
        } else {
            document.getElementById("btnQuimico").disabled = true;
        }
    }
}

function siguienteCaso() {
    indice++;

    if (indice < casos.length) {
        mostrarCaso();
    } else {
        document.getElementById("casoActual").style.display = "none";
        document.getElementById("feedback").style.display = "none";
        document.getElementById("siguiente").style.display = "none";

        document.getElementById("resultadoFinal").innerHTML =
            `Has acertado ${aciertos} de ${casos.length}.`;
    }
}

function reiniciarActividad() {
    location.reload();
}

mostrarCaso();