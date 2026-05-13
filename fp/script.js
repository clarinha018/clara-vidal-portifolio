// Mapeamento de elementos [35, 36]
let prevButton = document.getElementById('prev');
let nextButton = document.getElementById('next');
let container = document.querySelector('.container');
let items = container.querySelectorAll('.list .item');
let indicator = document.querySelector('.indicators');
let dots = indicator.querySelectorAll('ul li');

let active = 0; // Índice do item atual [33]
let firstPosition = 0;
let lastPosition = items.length - 1; // Última posição dinâmica [37]

// Evento do botão "Próximo" [38, 39]
nextButton.onclick = () => {
    let itemOld = container.querySelector('.list .item.active');
    itemOld.classList.remove('active'); // Remove estado anterior [38]

    active = active + 1 > lastPosition ? 0 : active + 1; // Lógica de loop [39]
    container.style.setProperty('--calculation', 1); // Direção da animação [40]
    setSlider();
}

// Evento do botão "Anterior" [41, 42]
prevButton.onclick = () => {
    let itemOld = container.querySelector('.list .item.active');
    itemOld.classList.remove('active');

    active = active - 1 < firstPosition ? lastPosition : active - 1; // Lógica inversa [42]
    container.style.setProperty('--calculation', -1); // Inverte animação [40]
    setSlider();
}

// Função para atualizar o slide e indicadores [34]
function setSlider() {
    items[active].classList.add('active'); // Adiciona novo item ativo [39]

    // Atualiza os pontinhos (dots) [43]
    let dotOld = indicator.querySelector('ul li.active');
    dotOld.classList.remove('active');
    dots[active].classList.add('active');

    // Atualiza o número exibido [44, 45]
    indicator.querySelector('.number').innerHTML = '0' + (active + 1);
}