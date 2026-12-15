const espacio = document.getElementById("estrellas");
const estrellas = document.createElement("div");
estrellas.classList.add("estrella");

for (let i = 0; i < 600; i++) {

    const estrella = document.createElement("div");

    estrella.classList.add("estrella");

    const tamanio = Math.random() * 3 + 1;
    
    estrella.style.opacity = Math.random();

    estrella.style.animationDuration = (Math.random() * 5 + 2) + "s";

    estrella.style.width = tamanio + "px";
    estrella.style.height = tamanio + "px";

    estrella.style.left = Math.random() * 100 + "%";
    estrella.style.top = Math.random() * 100 + "%";

    espacio.appendChild(estrella);

}

/*estrella fugaz*/
// Control de las lluvias
let lluviaActiva = false;
let ultimaZonaGrupo = "arriba";

// Crear un meteorito
function crearMeteorito(left, top, angulo, retraso, duracion) {

    const fugaz = document.createElement("div");
    fugaz.classList.add("fugaz");

    fugaz.style.left = left;
    fugaz.style.top = top;

    const distancia = Math.random() * 250 + 500;
    const radianes = angulo * Math.PI / 180;

    const movimientoX = Math.cos(radianes) * distancia;
    const movimientoY = Math.sin(radianes) * distancia;

    fugaz.style.setProperty("--angulo", angulo + "deg");
    fugaz.style.setProperty("--mov-x", movimientoX + "px");
    fugaz.style.setProperty("--mov-y", movimientoY + "px");

    fugaz.style.animationDuration = duracion + "s";
    fugaz.style.animationDelay = retraso + "s";

    espacio.appendChild(fugaz);

    fugaz.addEventListener("animationend", () => {
        fugaz.remove();
    });
}


// LLUVIA GRUPAL
function crearLluvia() {

    lluviaActiva = true;

    // Elegir una zona aleatoria
    const zonas = ["arriba", "izquierda", "derecha"];

    const zona = zonas[
        Math.floor(Math.random() * zonas.length)
    ];

    ultimaZonaGrupo = zona;

    let inicioX;
    let inicioY;
    let angulo;

    if (zona === "arriba") {

        inicioX = Math.random() * 70 + 15;
        inicioY = -8;

        angulo = Math.random() < 0.5
            ? Math.random() * 20 + 50
            : Math.random() * 20 + 110;

    } else if (zona === "izquierda") {

        inicioX = -10;
        inicioY = Math.random() * 70 + 10;

        angulo = Math.random() * 20 + 35;

    } else {

        inicioX = 110;
        inicioY = Math.random() * 70 + 10;

        angulo = Math.random() * 20 + 125;
    }

    // Crear varios meteoritos desde la misma zona
    for (let i = 0; i < 10; i++) {

        const desplazamientoX = (Math.random() - 0.5) * 5;
        const desplazamientoY = (Math.random() - 0.5) * 5;

        crearMeteorito(
            (inicioX + desplazamientoX) + "%",
            (inicioY + desplazamientoY) + "%",
            angulo,
            Math.random() * 1.5,
            Math.random() * 1.5 + 2.5
        );
    }

    // Terminar la lluvia
    setTimeout(() => {
        lluviaActiva = false;
    }, 5500);

    // Próxima lluvia entre 20 y 30 segundos
    const siguienteLluvia = Math.random() * 10000 + 20000;

    setTimeout(crearLluvia, siguienteLluvia);
}


// METEORITOS INDIVIDUALES
function crearIndividual() {

    if (lluviaActiva) {
        setTimeout(crearIndividual, 1500);
        return;
    }

    // Elegir entre 5 y 6 meteoritos
    const cantidad = Math.floor(Math.random() * 2) + 5;

    for (let i = 0; i < cantidad; i++) {

        // Elegir una zona aleatoria
        const zonas = ["arriba", "izquierda", "derecha"];

        let zonasDisponibles = zonas.filter(
            zona => zona !== ultimaZonaGrupo
        );

        const zona = zonasDisponibles[
            Math.floor(Math.random() * zonasDisponibles.length)
        ];

        let left;
        let top;
        let angulo;

        if (zona === "arriba") {

            left = Math.random() * 100;
            top = -8;

            angulo = Math.random() * 50 + 65;

        } else if (zona === "izquierda") {

            left = -10;
            top = Math.random() * 100;

            angulo = Math.random() * 35 + 30;

        } else {

            left = 110;
            top = Math.random() * 100;

            angulo = Math.random() * 35 + 115;
        }

        // Pequeños retrasos para que no aparezcan exactamente juntos
        crearMeteorito(
            left + "%",
            top + "%",
            angulo,
            Math.random() * 2.5,
            Math.random() * 1.5 + 3
        );
    }

    // Próximo grupo individual entre 4 y 7 segundos
    setTimeout(
        crearIndividual,
        Math.random() * 3000 + 4000
    );
}


// Iniciar los dos sistemas
crearLluvia();
crearIndividual();

/*anima el viaje al hacer click en el botón*/
const botonEntrar = document.getElementById("entrar");
const viaje = document.getElementById("viaje");

/* Contenedor de las líneas de velocidad */
const contenedorLineas = viaje.querySelector(".lineas-viaje");

/* Generar estrellas para el viaje */
for (let i = 0; i < 500; i++) {

    const linea = document.createElement("span");
    linea.classList.add("linea-viaje");

    /* Dirección de movimiento */
    const angulo = Math.random() * 360;

    /* Longitud: predominan las líneas cortas */
    let longitud;

    if (Math.random() < 0.75) {
        longitud = 35 + Math.random() * 85;
    } else {
        longitud = 120 + Math.random() * 100;
    }

    /* Distancia que recorrerá cada estrella */
    const inicio = Math.random() * 35;

    const distanciaFinal =
        Math.max(window.innerWidth, window.innerHeight) *
        (0.45 + Math.random() * 0.3);

    /* Variaciones de brillo y velocidad */
    const brillo = 0.3 + Math.random() * 0.5;
    const duracion = 3.2 + Math.random() * 0.9;
    const retraso = Math.random() * 0.5;

    /* Grosor y desenfoque */
    const grosor = Math.random() < 0.85 ? 0.7 : 1.2;
    const desenfoque = Math.random() < 0.8 ? 0 : 0.8;

    /* Aplicar características */
    linea.style.setProperty("--angulo", `${angulo}deg`);
    linea.style.setProperty("--longitud", `${longitud}px`);
    linea.style.setProperty("--inicio", `${inicio}px`);
    linea.style.setProperty("--final", `${distanciaFinal}px`);
    linea.style.setProperty("--brillo", brillo);
    linea.style.setProperty("--duracion", `${duracion}s`);
    linea.style.setProperty("--retraso", `${retraso}s`);
    linea.style.setProperty("--grosor", `${grosor}px`);
    linea.style.setProperty("--desenfoque", `${desenfoque}px`);

    contenedorLineas.appendChild(linea);
}




/* Elementos que tendrán desaparición progresiva */
const textosInicio = document.querySelectorAll(
    "#inicio .subtitulo, #inicio h1, #inicio .descripcion, #inicio button"
);

/* Convertimos cada carácter en un elemento independiente */
let ordenGlobal = 0;

textosInicio.forEach(elemento => {

    const texto = elemento.textContent;
    const caracteres = [
        ...new Intl.Segmenter("es", {
            granularity: "grapheme"
        }).segment(texto)
    ];

    elemento.textContent = "";

    caracteres.forEach(item => {

        const caracter = item.segment;

        /* Conservamos los espacios */
        if (caracter === " " || caracter === "\n") {
            elemento.appendChild(document.createTextNode(caracter));
            return;
        }

        const letra = document.createElement("span");

        letra.classList.add("letra");
        letra.textContent = caracter;

        /* Conservamos el color especial del corazón */
        if (caracter === "♥") {
            letra.classList.add("corazon");
        }

        letra.style.setProperty("--orden", ordenGlobal);

        elemento.appendChild(letra);

        ordenGlobal++;
    });

});

/* Calculamos cuánto tarda en desaparecer la última letra */
const tiempoDesaparicion = (ordenGlobal - 1) * 18 + 700 + 150;




botonEntrar.addEventListener("click", () => {

    botonEntrar.disabled = true;

    /* Identificamos la última letra */
    const letras = document.querySelectorAll("#inicio .letra");
    const ultimaLetra = letras[letras.length - 1];

    /* Función que inicia la hipervelocidad */
    function iniciarViaje() {

        setTimeout(() => {

            viaje.classList.add("activo");

            /* Entramos al segundo universo */
            setTimeout(() => {
                window.location.href = "./Universo/Universo.html";
            }, 4200);

        }, 150);
    }

    /* Esperamos a que termine la desaparición */
    if (ultimaLetra) {

        function esperarDesaparicion(evento) {

            if (evento.target !== ultimaLetra) return;
            if (evento.propertyName !== "opacity") return;

            ultimaLetra.removeEventListener(
                "transitionend",
                esperarDesaparicion
            );

            iniciarViaje();
        }

        ultimaLetra.addEventListener(
            "transitionend",
            esperarDesaparicion
        );

    } else {
        iniciarViaje();
    }

    /* Comienza la desaparición */
    document.getElementById("inicio").classList.add("saliendo");

});


