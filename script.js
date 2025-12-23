$(document).ready(function () {

    const imagens = [
        'imagens/foto1.jpeg',
        'imagens/foto2.jpeg',
        'imagens/foto3.jpeg',
        'imagens/foto4.jpeg',
        'imagens/foto5.jpeg',
        'imagens/foto6.jpeg'
    ];

    let indiceAtual = 0;

    const $lightbox = $('.lightbox');
    const $img = $('.imagem-lightbox');
    const $contador = $('.contador');

    // Abre o lightbox
    $('.miniatura').click(function () {
        indiceAtual = $(this).data('index');
        atualizarImagem();
        $lightbox.fadeIn();
    });

    // Fecha o lightbox
    $('.fechar').click(function () {
        $lightbox.fadeOut();
    });

    // Próxima imagem
    $('.proximo').click(function () {
        indiceAtual = (indiceAtual + 1) % imagens.length;
        atualizarImagem();
    });

    // Imagem anterior
    $('.anterior').click(function () {
        indiceAtual = (indiceAtual - 1 + imagens.length) % imagens.length;
        atualizarImagem();
    });

    // Navegação pelo teclado
    $(document).keydown(function (e) {
        if (!$lightbox.is(':visible')) return;

        if (e.key === "Escape") $lightbox.fadeOut();
        if (e.key === "ArrowRight") $('.proximo').click();
        if (e.key === "ArrowLeft") $('.anterior').click();
    });

    function atualizarImagem() {
        $img.attr('src', imagens[indiceAtual]);
        $contador.text((indiceAtual + 1) + " / " + imagens.length);
    }

});
