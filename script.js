document.addEventListener('DOMContentLoaded', function(){
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade')
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade')

    botaoDeAcessibilidade.addEventListener('click', function (){
        botaoDeAcessibilidade.classList.toggle('rotacao-botao');
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista')
       })

    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');
    const alterarCorBotao = document.getElementById('alterar-cor');

    let tamanhoAtualFonte = 1;
    let corPadrao = true; 


    aumentaFonteBotao.addEventListener('click', function(){
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`

    })

    diminuiFonteBotao.addEventListener('click', function(){
        tamanhoAtualFonte -= 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`

    })

    alterarCorBotao.addEventListener('click', function() {
        if (corPadrao) {
            document.body.style.color = '#ffffff'; // texto branco
            document.body.style.backgroundColor = '#000000'; // fundo preto
        } else {
            document.body.style.color = '#000000'; // texto preto
            document.body.style.backgroundColor = '#ffffff'; // fundo branco
        }
        corPadrao = !corPadrao;
    });


})