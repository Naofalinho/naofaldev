document.addEventListener('DOMContentLoaded', function () {
    // Seleciona todos os elementos h2 que têm o atributo data-count
    const counters = document.querySelectorAll('h2[data-count]');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));  // Valor do contador
        let current = 0;  // Valor inicial

        const increment = () => {
            // Calcula a diferença entre o valor atual e o valor final
            if (current < target) {
                current += Math.ceil(target / 100);  // Aumento progressivo
                counter.textContent = current;
                requestAnimationFrame(increment);  // Chama a função novamente para a próxima animação
            } else {
                counter.textContent = target;  // Garante que o número chegue ao valor final
            }
        };

        increment();  // Inicia a contagem
    });
});
