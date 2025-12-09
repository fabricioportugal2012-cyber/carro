let prevButton = document.getElementById('prev');
let nextButton = document.getElementById('next');
let container = document.querySelector('.container');
let items = document.querySelectorAll('.list .item');
let indicator = document.querySelector('.indicators');
let dots = indicator.querySelectorAll('ul li');

let active = 0;
let firstPosition = 0;
let lastPosition = items.length - 1;

nextButton.onclick = () => {

    // remover item ativo
    let itemOld = container.querySelector('.list .item.active');
    if (itemOld) itemOld.classList.remove('active');

    // mudar índice ativo
    active = active + 1 > lastPosition ? 0 : active + 1;
    items[active].classList.add('active');

    // atualizar dots
    let dotOld = indicator.querySelector('ul li.active');
    if (dotOld) dotOld.classList.remove('active');
    dots[active].classList.add('active');

    // atualizar número
    indicator.querySelector('.number').innerHTML = '0' + (active + 1)
};

prevButton.onclick = () => {

    let itemOld = container.querySelector('.list .item.active');
    if (itemOld) itemOld.classList.remove('active');

    // lógica correta para voltar
    active = active - 1 < firstPosition ? lastPosition : active - 1;
    items[active].classList.add('active');

    // atualizar dots
    let dotOld = indicator.querySelector('ul li.active');
    if (dotOld) dotOld.classList.remove('active');
    dots[active].classList.add('active');

    // atualizar número
    indicator.querySelector('.number').innerHTML = '0' + (active + 1)
};
