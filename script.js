$(document).ready(function () {

    /*contador*/

    let quantidadeCursos = $(".curso").length;
    $("#contador").text("Cursos Disponíveis: " + quantidadeCursos);

    /*mostrar/ocultar*/

    $("#toggleInfo").click(function () {
        $("#conteudoExtra").slideToggle();
    });

    /*modo escuro*/

    $("#modoEscuro").click(function () {
        $("body").toggleClass("dark-mode");
    });

    /*pesquisa*/

    $("#pesquisa").keyup(function () {

        let valor = $(this).val().toLowerCase();

        $(".curso").filter(function () {

            $(this).toggle(
                $(this).text().toLowerCase().indexOf(valor) > -1
            );

        });

    });

    /*formulário*/

    $("#formContato").submit(function (e) {

        e.preventDefault();

        alert("Obrigada por entrar em contato!");

        this.reset();

    });

    /*botão topo*/

    $(window).scroll(function () {

        if ($(this).scrollTop() > 300) {
            $("#btnTopo").fadeIn();
        } else {
            $("#btnTopo").fadeOut();
        }

    });

    $("#btnTopo").click(function () {

        $("html, body").animate(
            {
                scrollTop: 0
            },
            600
        );

    });

    /*data automatica*/

    const hoje = new Date();

    const dataFormatada =
        hoje.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

    $("#dataAtual").text("Data: " + dataFormatada);

});