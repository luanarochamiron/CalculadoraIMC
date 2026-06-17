var peso = document.querySelector('#peso');
var altura = document.querySelector('#altura');
var res = document.querySelector('.res');
var btnCalcular = document.querySelector('#btn-calcular');

// Adicionando o evento de clique e chamando a função
btnCalcular.addEventListener('click', calcular);

function calcular(event) {
    // Retira o comportamento padrão de recarregar a página ao enviar o formulário
    event.preventDefault();

    // Pegando os valores digitados
    var pesoValue = peso.value;
    var alturaValue = altura.value;

    // Validação caso os campos estejam vazios ou zerados
    if (pesoValue == 0 || alturaValue == 0) {
        btnCalcular.value = 'Erro';
        res.innerHTML = 'Erro: Preencha todos os campos!';
        return; // Sai da função e não executa o cálculo
    }

    // Cálculo do IMC (Peso dividido por altura ao quadrado)
    // No vídeo foi simulada a conversão/uso de Math.pow ou multiplicação direta
    var imc = pesoValue / (alturaValue * alturaValue);
    var imcFormatado = imc.toFixed(2); // Deixa apenas duas casas decimais

    var classificacaoTexto = '';

    // Estrutura condicional (If / Else If) para definir a classificação
    if (imc < 17) {
        classificacaoTexto = 'Muito abaixo do peso';
    } else if (imc >= 17 && imc <= 18.49) {
        classificacaoTexto = 'Abaixo do peso';
    } else if (imc >= 18.5 && imc <= 24.99) {
        classificacaoTexto = 'Peso normal';
    } else if (imc >= 25 && imc <= 29.99) {
        classificacaoTexto = 'Acima do peso';
    } else if (imc >= 30 && imc <= 34.99) {
        classificacaoTexto = 'Obesidade I';
    } else if (imc >= 35 && imc <= 39.99) {
        classificacaoTexto = 'Obesidade II';
    } else {
        classificacaoTexto = 'Obesidade III';
    }

    exibirResultado(pesoValue, alturaValue, imcFormatado, classificacaoTexto);

    // Resetando os campos de texto do formulário
    peso.value = '';
    altura.value = '';

    // Alterando o texto do botão para "Refazer"
    btnCalcular.value = 'Refazer'; 

}

function exibirResultado(pesoValue, alturaValue, imcFormatado, classificacaoTexto) {

    res.innerHTML = `
        <div>
            <p>Peso</p>
            <p>Altura</p>
            <p>IMC</p>
            <p>Resultado</p>
        </div>
        <div>
            <p>${pesoValue}kg</p>
            <p>${alturaValue}m</p>
            <p>${imcFormatado}</p>
            <p>${classificacaoTexto}</p>
        </div>
    `;

}