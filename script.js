document.addEventListener('DOMContentLoaded', () => {
    const exercicioEl = document.getElementById('exercicio');
    const respostaInput = document.getElementById('resposta');
    const verificarBtn = document.getElementById('verificar');
    const novoExercicioBtn = document.getElementById('novo-exercicio');
    const feedbackEl = document.getElementById('feedback');

    let a, b, c;
    let respostaCorreta;

    // Função para gerar um novo exercício de álgebra (ex: ax + b = c)
    function gerarExercicio() {
        // Gera números aleatórios entre -10 e 10
        a = Math.floor(Math.random() * 21) - 10;
        b = Math.floor(Math.random() * 21) - 10;
        c = Math.floor(Math.random() * 21) - 10;
        
        // Garante que a ≠ 0 para evitar divisão por zero
        if (a === 0) {
            a = 1;
        }

        // Calcula a resposta correta para a equação ax + b = c
        // x = (c - b) / a
        respostaCorreta = (c - b) / a;

        // Formata a equação para exibição
        let equacao = `${a}x`;
        if (b >= 0) {
            equacao += ` + ${b} = ${c}`;
        } else {
            equacao += ` - ${Math.abs(b)} = ${c}`;
        }
        exercicioEl.textContent = equacao;
        
        feedbackEl.textContent = '';
        respostaInput.value = '';
    }

    // Função para verificar a resposta do usuário
    function verificarResposta() {
        const respostaUsuario = parseFloat(respostaInput.value);
        
        if (isNaN(respostaUsuario)) {
            feedbackEl.textContent = 'Por favor, digite um número válido.';
            feedbackEl.className = 'errado';
            return;
        }

        // Usa um pequeno epsilon para lidar com imprecisões de ponto flutuante
        if (Math.abs(respostaUsuario - respostaCorreta) < 0.001) {
            feedbackEl.textContent = 'Correto! 🎉';
            feedbackEl.className = 'correto';
        } else {
            feedbackEl.textContent = `Errado. A resposta correta era ${respostaCorreta.toFixed(2)}.`;
            feedbackEl.className = 'errado';
        }
    }

    // Adiciona "escutadores de eventos" aos botões
    verificarBtn.addEventListener('click', verificarResposta);
    novoExercicioBtn.addEventListener('click', gerarExercicio);
    
    // Gera o primeiro exercício quando a página carrega
    gerarExercicio();
});