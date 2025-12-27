// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', () => {

    // --- VARIÁVEIS PARA O CARROSSEL ---
    const slides = document.querySelectorAll('.carrossel-slide');
    const indicadores = document.querySelectorAll('.carrossel-ponto');
    const setaEsquerda = document.querySelector('.carrossel-seta-esquerda');
    const setaDireita = document.querySelector('.carrossel-seta-direita');

    // Variáveis de controle do carrossel
    let slideAtual = 1;
    const totalSlides = slides.length; // Deve ser 3

    // --- VARIÁVEIS PARA O MENU HAMBURGER ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.cabecalho-menu');

    // ===================================================
    // FUNÇÕES DO CARROSSEL
    // ===================================================

    // Função para atualizar o slide visível e os indicadores
    function mostrarSlide(index) {
        // 1. Esconde todos os slides e remove a classe 'active'
        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // 2. Remove o destaque de todos os indicadores
        indicadores.forEach(ponto => {
            ponto.classList.remove('active');
        });

        // 3. Mostra o slide desejado e adiciona a classe 'active'
        slides[index - 1].classList.add('active');

        // 4. Ativa o indicador correspondente
        indicadores[index - 1].classList.add('active');

        // 5. Atualiza a variável de controle
        slideAtual = index;
    }

    // Função para avançar para o próximo slide
    function proximoSlide() {
        if (slideAtual >= totalSlides) {
            mostrarSlide(1); // Volta para o primeiro slide
        } else {
            mostrarSlide(slideAtual + 1);
        }
    }

    // Função para voltar para o slide anterior
    function slideAnterior() {
        if (slideAtual <= 1) {
            mostrarSlide(totalSlides); // Volta para o último slide
        } else {
            mostrarSlide(slideAtual - 1);
        }
    }


    // ===================================================
    // EVENT LISTENERS DO CARROSSEL
    // ===================================================

    // 1. Setas laterais
    setaDireita.addEventListener('click', proximoSlide);
    setaEsquerda.addEventListener('click', slideAnterior);

    // 2. Indicadores inferiores (Pontos)
    indicadores.forEach(ponto => {
        ponto.addEventListener('click', (event) => {
            // Pega o número do slide do atributo 'data-slide-to'
            const slideIndex = parseInt(event.target.getAttribute('data-slide-to'));
            mostrarSlide(slideIndex);
        });
    });

    // 3. Autoplay (ATIVADO!)
    // Inicia a transição automática a cada 5 segundos (5000ms)
    setInterval(proximoSlide, 5000);


    // ===================================================
    // LÓGICA DO MENU HAMBURGER PARA MOBILE
    // ===================================================

    menuToggle.addEventListener('click', () => {
        // Alterna a classe 'menu-aberto' tanto no toggle (para o efeito "X")
        // quanto no menu de navegação (para mostrar/esconder o menu)
        menuToggle.classList.toggle('menu-aberto');
        navMenu.classList.toggle('menu-aberto');
    });

    // Fechar o menu ao clicar em um link (melhora a usabilidade mobile)
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('menu-aberto');
            navMenu.classList.remove('menu-aberto');
        });
    });


    // ===================================================
    // INICIALIZAÇÃO
    // ===================================================

    // Garante que o primeiro slide seja exibido ao carregar
    mostrarSlide(1);
});