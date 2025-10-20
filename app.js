const q = prompt("сколько будет 7+ или -15?");

switch(true) {
    case Number(q) === -8:
    case Number(q) === 22:
    case q === 'Я не робот':
        console.log('Успех');
        break;
    default:
        console.log('Вы робот');
}   