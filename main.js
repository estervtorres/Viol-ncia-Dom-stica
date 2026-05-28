const cartaoEmail = document.getElementById("cartaoEmail");
const cartaoGithub = document.getElementById("cartaoGithub");
const menuToggle = document.getElementById("menu-toggle");
const menu = document.querySelector(".menu"); //seleciona um elemento so
const setas = document.querySelectorAll(".setas label");//seleciona mais d um


/* SOM */

const somVirar = new Audio("flip.mp3");

const somSlide = new Audio("somcarrossel.mp3");

/* TOCAR SOM */

setas.forEach(function(seta){
 // "Para cada" item da lista..
    seta.addEventListener("click", function(){
        // "Escute" o clique no botão e mostre um alerta

        somSlide.currentTime = 0;
        somSlide.play();

    });

});


/* EMAIL */

cartaoEmail.addEventListener("click", function(){

    cartaoEmail.classList.toggle("virado");
    somVirar.currentTime = 0;
    somVirar.play();

});

/* GITHUB */

cartaoGithub.addEventListener("click", function(){

    cartaoGithub.classList.toggle("virado");

    somVirar.currentTime = 0;
    somVirar.play();

});

/* FECHAR AO CLICAR FORA */

document.addEventListener("click", function(event){

    if(
        menuToggle.checked &&
        !menu.contains(event.target) &&
        event.target.id !== "menu-toggle" &&
        !event.target.classList.contains("menu-icon")
    ){

        menuToggle.checked = false;

    }

});


// =========================================
// PEGANDO ELEMENTOS DO HTML
// =========================================

// áudio da música
const musica = document.getElementById("musica");

// botão de pausar/despausar
const btnMusica = document.getElementById("btn-musica");


// =========================================
// CONFIGURAÇÕES INICIAIS
// =========================================

// quando a página carregar
window.addEventListener("load", () => {

    // define volume da música
    musica.volume = 0.3;

});


// =========================================
// BOTÃO DE PLAY / PAUSE
// =========================================

// quando clicar no botão
btnMusica.addEventListener("click", () => {

    // verifica se a música está pausada
    if (musica.paused) {

        // toca música
        musica.play();

        // muda ícone para pause
        btnMusica.innerHTML = "⏸";
    } 
    
    // se a música estiver tocando
    else {

        // pausa música
        musica.pause();

        // muda ícone para play
        btnMusica.innerHTML = "▶";
    }

});