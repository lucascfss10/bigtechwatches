document.addEventListener('DOMContentLoaded', () => {
    const inputBusca = document.getElementById('inputBusca');
    const cards = document.querySelectorAll('.card');

    // BUSCA POR TEXTO
    inputBusca.addEventListener('input', () => {
        const termo = inputBusca.value.toLowerCase();
        cards.forEach(card => {
            const nome = card.getAttribute('data-nome').toLowerCase();
            card.style.display = nome.includes(termo) ? "block" : "none";
        });
    });
});

// FILTRO POR PREÇO
function filtrarPreco(min, max) {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const preco = parseFloat(card.getAttribute('data-preco'));
        if (preco >= min && preco <= max) {
            card.style.display = "block";
            card.style.animation = "fadeIn 0.5s ease forwards";
        } else {
            card.style.display = "none";
        }
    });
}