// ==========================================
// LÓGICA: ANIMATED NAVBAR (Hover)
// ==========================================
const listItems = document.querySelectorAll('.navigation .list');

function activeLink() {
    // Quitamos la clase 'active' de todos los elementos
    listItems.forEach((item) =>
        item.classList.remove('active'));
    
    // Le agregamos la clase 'active' al elemento que tiene el cursor encima
    this.classList.add('active');
}

// Escuchamos el evento 'mouseenter' (pasar el ratón por encima) en lugar de 'click'
listItems.forEach((item) =>
    item.addEventListener('mouseenter', activeLink));