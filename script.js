const slides = document.querySelectorAll('.carousel img');

let current = 0;

function cambiarSlide(){

    slides[current].classList.remove('active');

    current++;

    if(current >= slides.length){
        current = 0;
    }

    slides[current].classList.add('active');
}

setInterval(cambiarSlide, 3000);