document.addEventListener('DOMContentLoaded', () => {
    const freteForm = document.getElementById('freteForm');
    const distanciaInput = document.getElementById('distancia');
    const checkEscada = document.getElementById('checkEscada');
    const valorEstimadoDisplay = document.getElementById('valorEstimado');
    const nomeInput = document.getElementById('nome');
    const whatsappInput = document.getElementById('whatsapp');
    const whatsappLink = document.getElementById('whatsappLink');
    const tempoEsperaSelect = document.getElementById('tempoEspera'); // NOVO ELEMENTO

    // --- Parâmetros de Cálculo ---
    const TAXA_FIXA = 80.00; // Frete mínimo (até 5 km)
    const VALOR_KM_ADICIONAL = 3.00; // Valor por km após os primeiros 5 km
    const VALOR_ESPERA_15MIN = 25.00; // NOVO VALOR (R$ 25,00 a cada 15 min de espera extra)

    // Função principal de cálculo
    function calcularFrete() {
        const distancia = parseFloat(distanciaInput.value) || 0;
        const unidadesEspera = parseInt(tempoEsperaSelect.value) || 0; // NOVO

        let custoTotal = 0;
        
        // 1. Cálculo da Taxa Fixa
        custoTotal += TAXA_FIXA;

        // 2. Cálculo do Km Adicional (após os 5km iniciais)
        if (distancia > 5) {
            const kmRodado = (distancia - 5) * VALOR_KM_ADICIONAL;
            custoTotal += kmRodado;
        }

        // 3. Cálculo dos Extras
        if (checkEscada.checked) {
            custoTotal += parseFloat(checkEscada.value); // + R$ 40,00
        }
        
        // 4. Cálculo do Tempo de Espera (NOVO)
        if (unidadesEspera > 0) {
            custoTotal += unidadesEspera * VALOR_ESPERA_15MIN;
        }

        // 5. Atualiza o display
        valorEstimadoDisplay.textContent = formatarMoeda(custoTotal);
        return custoTotal;
    }

    // Função para formatar o valor como Real Brasileiro
    function formatarMoeda(valor) {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    // Listeners para o cálculo em tempo real
    distanciaInput.addEventListener('input', calcularFrete);
    checkEscada.addEventListener('change', calcularFrete);
    tempoEsperaSelect.addEventListener('change', calcularFrete); // NOVO LISTENER

    // Inicializa o cálculo ao carregar a página
    calcularFrete();

    // --- Ação de Envio (WhatsApp) ---
    freteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const valorFinal = calcularFrete();
        const nome = nomeInput.value;
        const whatsapp = whatsappInput.value;
        const distancia = distanciaInput.value || 'Não informada';
        const tipoServico = freteForm.tipoServico.options[freteForm.tipoServico.selectedIndex].text;
        const unidadesEspera = parseInt(tempoEsperaSelect.value) || 0;
        
        const extras = [];
        if (checkEscada.checked) extras.push('Escada/Andares');
        if (unidadesEspera > 0) extras.push(`${unidadesEspera * 15} minutos de Espera Extra`); // NOVO DETALHE

        const extrasTexto = extras.length > 0 ? `Extras: ${extras.join(', ')}.` : 'Sem extras.';

        // Monta a mensagem para o WhatsApp
        const mensagem = `
Olá, sou ${nome}. Meu WhatsApp é ${whatsapp}. Gostaria de solicitar um orçamento para frete.
*Distância Estimada:* ${distancia} km
*Tipo de Serviço:* ${tipoServico}
*Valor Estimado:* ${formatarMoeda(valorFinal)}
*Detalhes:* ${extrasTexto}

Por favor, confirme a disponibilidade e o valor final.
`;
        
        // O número está correto: 5511995881856
        const whatsappURL = `https://api.whatsapp.com/send?phone=5511995881856&text=${encodeURIComponent(mensagem.trim())}`;
        
        window.open(whatsappURL, '_blank');
    });

    // O número está correto: 5511995881856
    whatsappLink.href = 'https://wa.me/5511995881856'; 
});