let list = document.querySelectorAll('.item');
let next = document.getElementById('next');
let prev = document.getElementById('prev'); // CORREÇÃO 1: Nome da variável corrigido

let count = list.length; // Retorna 3 [5]
let active = 0;

next.onclick = () => {
    // Remove a classe do item que estava ativo anteriormente [4]
    let activeOld = document.querySelector('.item.active');
    activeOld.classList.remove('active');

    // Lógica Ternária: se for o último item, volta para o zero [6]
    active = active >= count - 1 ? 0 : active + 1;
    
    // CORREÇÃO 2: Usa a variável 'active' em vez de um número fixo [3]
    list[active].classList.add('active');
}

prev.onclick = () => {
    // Remove a classe do item que estava ativo [4]
    let activeOld = document.querySelector('.item.active');
    activeOld.classList.remove('active');

    // Lógica Ternária: se estiver no primeiro, volta para o último (count - 1) [7, 8]
    active = active <= 0 ? count - 1 : active - 1;
    
    list[active].classList.add('active');
}
