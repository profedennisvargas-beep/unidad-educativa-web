// =========================
// CARRUSEL FUNCIONAL
// =========================

// OBTENER IMÁGENES
const slides =
document.querySelectorAll(".carousel-img");

// BOTONES
const nextBtn =
document.querySelector(".next");

const prevBtn =
document.querySelector(".prev");

// ÍNDICE
let current = 0;

// =========================
// MOSTRAR IMAGEN
// =========================

function showSlide(index){

    // QUITAR ACTIVE
    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    // AGREGAR ACTIVE
    slides[index].classList.add("active");
}

// =========================
// SIGUIENTE
// =========================

function nextSlide(){

    current++;

    if(current >= slides.length){

        current = 0;
    }

    showSlide(current);
}

// =========================
// ANTERIOR
// =========================

function prevSlide(){

    current--;

    if(current < 0){

        current = slides.length - 1;
    }

    showSlide(current);
}

// =========================
// EVENTOS BOTONES
// =========================

if(nextBtn){

    nextBtn.addEventListener(
        "click",
        nextSlide
    );
}

if(prevBtn){

    prevBtn.addEventListener(
        "click",
        prevSlide
    );
}

// =========================
// INICIAR AUTOMÁTICO
// =========================

if(slides.length > 0){

    showSlide(current);

    setInterval(nextSlide, 4000);
}