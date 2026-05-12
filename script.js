/* =========================================
   ANIMAÇÃO DOS CARDS AO ROLAR
========================================= */

const cards = document.querySelectorAll(
'.card, .skill-card, .social-card, .timeline-card'
);

cards.forEach(card => {

    card.style.opacity = '0';

    card.style.transform = 'translateY(40px)';

    card.style.transition =
    '0.7s ease';

});


window.addEventListener('scroll', revealCards);

window.addEventListener('load', revealCards);


function revealCards(){

    cards.forEach(card => {

        const cardTop =
        card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){

            card.style.opacity = '1';

            card.style.transform =
            'translateY(0)';

        }

    });

}


/* =========================================
   HEADER AO ROLAR
========================================= */

const header =
document.querySelector('header');


window.addEventListener('scroll', () => {

    if(window.scrollY > 50){

        header.style.background =
        'rgba(5, 0, 15, 0.92)';

        header.style.borderBottom =
        '1px solid rgba(168,85,247,0.2)';

        header.style.boxShadow =
        '0 0 25px rgba(0,0,0,0.25)';

    }else{

        header.style.background =
        'rgba(5,0,15,0.65)';

        header.style.borderBottom =
        '1px solid rgba(255,255,255,0.05)';

        header.style.boxShadow =
        'none';

    }

});


/* =========================================
   HERO ANIMATION
========================================= */

const heroText =
document.querySelector('.hero-text');


heroText.style.opacity = '0';

heroText.style.transform =
'translateY(30px)';

heroText.style.transition =
'1s ease';


window.addEventListener('load', () => {

    heroText.style.opacity = '1';

    heroText.style.transform =
    'translateY(0)';

});


/* =========================================
   SCROLL SUAVE MENU
========================================= */

const menuLinks =
document.querySelectorAll('.menu a');


menuLinks.forEach(link => {

    link.addEventListener('click', (e) => {

        e.preventDefault();

        const id =
        link.getAttribute('href');

        const section =
        document.querySelector(id);

        window.scrollTo({

            top:
            section.offsetTop - 90,

            behavior:'smooth'

        });

    });

});


/* =========================================
   EFEITO LEVE NO FUNDO
========================================= */

const glow =
document.querySelector('.background-glow');


/* DESKTOP */

if(window.innerWidth > 768){

    window.addEventListener('mousemove', (e) => {

        const x =
        e.clientX / 35;

        const y =
        e.clientY / 35;

        glow.style.transform =
        `translate(${x}px, ${y}px)`;

    });

}


/* =========================================
   EFEITO TOUCH MOBILE
========================================= */

if(window.innerWidth <= 768){

    window.addEventListener('scroll', () => {

        const scrollY =
        window.scrollY / 10;

        glow.style.transform =
        `translateY(${scrollY}px)`;

    });

}