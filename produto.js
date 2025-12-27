document.querySelectorAll('.dot').forEach(botao => {
    botao.addEventListener('click', function () {
        // 1. Pega o caminho da imagem e o nome da cor que você escreveu no HTML
        const novaImagem = this.getAttribute('data-src');
        const nomeCor = this.getAttribute('data-nome');

        // 2. Troca a imagem principal na tela
        document.getElementById('imgPrincipal').src = novaImagem;

        // 3. Atualiza o texto do nome da cor
        document.getElementById('nomeCor').innerText = nomeCor;

        // 4. Muda a bolinha selecionada (efeito visual)
        document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
        this.classList.add('active');
    });
});