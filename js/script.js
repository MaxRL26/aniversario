
// =====================================
// FECHAS IMPORTANTES
// =====================================

// Primer aniversario
const primerAniversario = new Date(2026, 11, 18, 0, 0, 0);


// =====================================
// CONTADOR DEL TIEMPO JUNTOS
// =====================================

const fechaInicio = new Date(2025, 11, 18, 0, 0, 0);

function actualizarContador() {
    const ahora = new Date();

    // Tiempo transcurrido desde que comenzó la relación
    const diferencia = ahora - fechaInicio;

    const segundosTotales = Math.floor(diferencia / 1000);

    const dias = Math.floor(segundosTotales / 86400);
    const horas = Math.floor((segundosTotales % 86400) / 3600);
    const minutos = Math.floor((segundosTotales % 3600) / 60);
    const segundos = segundosTotales % 60;

    document.getElementById("tiempo").innerHTML =
    `${dias}d ${horas}h ${minutos}m ${segundos}s ❤️`;
}

// Actualizar cada segundo
actualizarContador();
setInterval(actualizarContador, 1000);


// =====================================
// ABRIR Y CERRAR CARTA
// =====================================

const botonCarta = document.getElementById("abrirCarta");

const contenidoCarta = document.getElementById("contenidoCarta");

botonCarta.addEventListener("click", function () {

    contenidoCarta.classList.toggle("visible");

    if (contenidoCarta.classList.contains("visible")) {

        botonCarta.textContent = "CERRAR CARTA";

        contenidoCarta.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        botonCarta.textContent = "LEER MI CARTA";

    }

});


// =====================================
// SORPRESA FINAL
// =====================================

const botonSorpresa = document.getElementById("botonSorpresa");

const mensajeFinal = document.getElementById("mensajeFinal");

botonSorpresa.addEventListener("click", function () {

    mensajeFinal.classList.add("visible");

    botonSorpresa.textContent = "TE AMO ❤️";

    botonSorpresa.disabled = true;

    mensajeFinal.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// =====================================
// ANIMACION AL DESPLAZARSE
// =====================================

const elementos = document.querySelectorAll(
    ".introduccion, .seccion"
);

const observador = new IntersectionObserver(
    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("aparecer");

                observador.unobserve(entrada.target);

            }

        });

    },
    {
        threshold: 0.08
    }
);

elementos.forEach((elemento) => {

    observador.observe(elemento);

});


// =====================================
// MENSAJE EN CONSOLA
// =====================================

console.log("Nuestra historia apenas comienza ❤️");

// =====================================
// ABRIR EL SOBRE DE ANIVERSARIO
// =====================================

const pantallaSobre = document.getElementById("pantallaSobre");

const botonAbrir = document.getElementById("botonAbrir");

botonAbrir.addEventListener("click", function () {

    // Iniciar animación
    pantallaSobre.classList.add("abriendo");

    // Evitar nuevos clics
    botonAbrir.disabled = true;

    // Cerrar la pantalla del sobre
    setTimeout(function () {

        pantallaSobre.classList.add("oculto");

    }, 900);

});
