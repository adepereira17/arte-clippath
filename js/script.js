// DADOS DAS OBRAS
const artworksData = {
    1: {
        title: "Explosão de Texturas",
        artist: "Marcello Viana",
        year: "2023",
        description: "Pintura abstrata com texturas expressivas em tons vibrantes de amarelo, laranja e verde-azulado. A metade superior é dominada por um amarelo ensolarado com respingos vermelhos, enquanto a parte inferior apresenta camadas espessas de tinta verde e azul-petróleo. Há pinceladas verticais e relevos de tinta que sugerem movimento e energia.",
        technique: "Impasto e Action Painting",
        dimensions: "120 x 90 cm",
        image: "./images/obra-01.avif"
    },
    2: {
        title: "A Passagem do Rebanho",
        artist: "Benjamin Williams Leader",
        year: "2022",
        description: "Pintura a óleo de uma cena rural bucólica. No centro, um rebanho de ovelhas caminha por uma estrada de terra sombreada por grandes árvores frondosas. À esquerda, um homem conversa com uma mulher sobre uma cerca, acompanhados por um cachorro pequeno. Ao fundo, um cavaleiro e gado seguem o rebanho próximo a casas de palha de estilo rústico europeu. A iluminação é suave, sugerindo o final de tarde, com tons predominantes de verde, marrom e dourado.",
        technique: "Pintura a óleo sobre tela.",
        dimensions: "80 x 80 x 80 cm",
        image: "./images/obra-02.avif"
    },
    3: {
        title: "A Alma da Natureza",
        artist: "Elena Solari",
        year: "2023",
        description: "Uma colagem digital ou ilustração surrealista formando a silheta do busto de uma mulher de perfil, voltada para a direita. A figura é inteiramente composta por elementos botânicos: o topo da cabeça e o cabelo são formados por grandes flores amarelas vibrantes, enquanto o rosto e o pescoço são delineados por folhas verdes densas. O ombro e o peito são representados por rodas amarelas e folhas verdes que parecem flutuar, deixando espaços vazios que completam a forma humana. O fundo é neutro, em um tom bege claro, com uma sombra suave projetada à esquerda.",
        technique: "Colagem Digital",
        dimensions: "Digital ∞",
        image: "./images/obra-03.jpg"
    },
    4: {
        title: "O Banquete das Flores",
        artist: "Jan Davidsz. de Heem",
        year: "2021",
        description: "Uma luxuosa pintura de natureza-morta em estilo barroco. Um vaso de bronze ornamentado transboarda com um arranjo denso de flores variadas, incluindo tulipas listradas de vermelho e branco, uma grande papoula laranja no topo, rosas cor-de-rosa, íris azuis e madressilvas. Pequenos insetos, como borboletas, uma libélula, caracóis e lagartas, estão espalhados entre as pétalas e na base de pedra escura. O fundo é preto profundo, fazendo com que as cores vibrantes das flores e os detalhes das texturas se destaquem com um forte contraste de luz e sombra.",
        technique: "Pintura a óleo (Estilo Barroco Holandês)",
        dimensions: "150 x 120 cm",
        image: "./images/obra-04.avif"
    },
    5:{
        title: "A Escolha da Leitura",
        artist: "Clarice Montenegro",
        year: "2022",
        description: "Close-up da mão de uma pessoa retirando um livro de uma estante cheia. A pessoa usa uma blusa de lã mostarda com a manga dobrada e várias pulseiras metálixas e uma larga de cor preta e branca no pulso. Os livros na prateleira têm lombadas coloridas e títulos visíveis, como The Night Detectives e Relentless Strike. O fundo está desfocado e escuro, criando um efeito de profundidade que destaca a ação da mão e os detalhes da lombadas.",
        technique: "Fotografia digital",
        dimensions: "100 x 150 cm",
        image: "./images/obra-05.avif"
    },
    6:{
        title: "O Início da Obra",
        artist: "Lucas Arteiro",
        year: "2023",
        description: "Fotografia em close-up de três pincéis de pintura com cerdas chatas, sujos de tinta fresca nas cores vermelho e amarelo. Os pincéis repousam sobre uma tela branca onde já existe uma mancha de tinta degradê que vai do vermelho ao laranja e amarelo. Ao fundo, fora de foco, aparecem tubos de tinta abertos e porções generosas de tinta azul, verde, amarela e vermelha, criando um ambiente de atelier artístico colorido.",
        technique: "Pintura de Tinta Acrílica",
        dimensions: "Variável",
        image: ".images/obra-06.avif"
    }
};

// ELEMENTOS DO DOM
const modal = document.getElementById('artModal');
const modalImage = document.getElementById('modalImage');
const motalTitle = document.getElementById('modalTitle');
const modalArtist = document.getElementById('modalArtist');
const modalYear = document.getElementById('modalYear');
const modalDescription = document.getElementById('modalDescription');
const modalTech = document.getElementById('modalTech');
const modalSize = document.getElementById('modalSize');
const closeButton = document.querySelector('.modal__close');
const artCards = document.querySelectorAll('.art-card');
const modalOverlay = document.querySelector('.modal__overlay');

// FUNÇÃO PARA ABRIR O MODAL COM OS DADOS DA OBRA
function openModal(artId){
    const artData = artworksData[artId];

    if(!artData) return;

    modalImage.src = artData.image;
    modalImage.alt = `Obra ${artData.title} de ${artData.artist}`;
    modalTitle.textContent = artData.title;
    modalArtist.textContent = artData.artist;
    modalYear.textContent = artData.year;
    modalDescription.textContent = artData.description;
    modalTech.textContent = artData.technique;
    modalSize.textContent = artData.dimensions;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        closeButton.focus();
    }, 100);
}

// FUNÇÃO PARA FECHAR O MODAL
function closeModal(){
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';

    if(lastFocusedElement){
        lastFocusedElement.focus();
    }
}

let lastFocusedElement = null;

// ADICIONA EVENT LISTENERS AOS CARDS
artCards.forEach((card, index) => {
    card.style.setProperty('--card-order', index);

    const button = card.querySelector('.art-card__button');
    const artId = card.getAttribute('data-art-id');

    card.addEventListener('click', (e) => {
        if(!e.target.closest('.art-card__button')){
            lastFocusedElement = card;
            openModal(artId);
        }
    });

    button.addEventListener('click', (e) => {
        e.stopPropagation();
        lastFocusedElement = card;
        openModal(artId);
    });

    card.addEventListener('keydown', (e) => {
        if(e.key === 'Enter' || e.key === ' '){
            e.preventDefault();
            lastFocusedElement = card;
            openModal(artId);
        }
    });
});

// EVENT LISTENERS PARA FECHAR O MODAL
closeButton.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && modal.classList.contains('active')){
        closeModal();
    }

    if(e.key === 'Tab' && modal.classList.contains('active')){
        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if(e.shiftKey){
            if(document.activeElement === firstElement){
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if(document.activeElement === lastElement){
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

modal.querySelector('.modal__content').addEventListener('click', (e) => {
    e.stopPropagation();
});

// EFEITO DE DIGITAÇÃO NO SUBTÍTULO
function typeWriterEffect(){
    const subtitle = document.querySelector('.header__subtitle');
    const text = subtitle.textContent;
    subtitle.textContent = '';

    let i = 0;
    const typing = setInterval(() => {
        if(i < text.length){
            subtitle.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typing);
        }
    }, 50);
}

document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');

    console.log('Galeria Forma & Espaço carregada com sucesso!');
    console.log(`${artCards.length} obras de arte carregadas`);
    console.log('Clip-path aplicado em todas as obras')
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if(prefersReducedMotion.matches){
    document.documentElement.style.setProperty('--transition-slow', '0.1s ease');
    document.documentElement.style.setProperty('--transition-normal', '0.05s ease');
}