// Sistema Kanban - Lógica Principal
let cardCounter = 1;
let kanbanData = {
    corte: { todo: [], inProgress: [], done: [] },
    pintura: { todo: [], inProgress: [], done: [] },
    montagem: { todo: [], inProgress: [], done: [] }
};

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeKanban();
    loadConfigToPanel();
    simulateInitialBottleneck();
});

// Inicializar Kanban
function initializeKanban() {
    updateAllCounters();
    setupDragAndDrop();
    console.log('Sistema Kanban inicializado');
}

// Carregar configurações no painel
function loadConfigToPanel() {
    document.getElementById('config-title').value = KANBAN_CONFIG.title;
    document.getElementById('config-subtitle').value = KANBAN_CONFIG.subtitle;
    document.getElementById('config-target').value = KANBAN_CONFIG.messages.productionTarget;
}

// Simular gargalo inicial (50 quadros acumulados na pintura)
function simulateInitialBottleneck() {
    // Adicionar quadros na pintura para simular o gargalo
    for (let i = 1; i <= 25; i++) {
        addCardToStage('pintura', 'todo', `Q-${String(i).padStart(3, '0')}`);
    }
    
    for (let i = 26; i <= 35; i++) {
        addCardToStage('pintura', 'inProgress', `Q-${String(i).padStart(3, '0')}`);
    }
    
    // Adicionar alguns quadros em outras etapas
    for (let i = 36; i <= 40; i++) {
        addCardToStage('corte', 'inProgress', `Q-${String(i).padStart(3, '0')}`);
    }
    
    for (let i = 41; i <= 45; i++) {
        addCardToStage('montagem', 'todo', `Q-${String(i).padStart(3, '0')}`);
    }
    
    cardCounter = 46;
    updateAllCounters();
    checkWipLimits();
}

// Adicionar cartão
function addCard(stage, column) {
    const cardId = `Q-${String(cardCounter).padStart(3, '0')}`;
    
    if (!canAddCard(stage, column)) {
        showMessage(KANBAN_CONFIG.messages.wipLimitReached, 'error');
        return;
    }
    
    addCardToStage(stage, column, cardId);
    cardCounter++;
    updateAllCounters();
    checkWipLimits();
    showMessage(`Cartão ${cardId} adicionado com sucesso!`, 'success');
}

// Adicionar cartão a uma etapa específica
function addCardToStage(stage, column, cardId) {
    const card = {
        id: cardId,
        stage: stage,
        column: column,
        createdAt: new Date(),
        movedAt: new Date()
    };
    
    kanbanData[stage][column].push(card);
    renderCard(card, stage, column);
}

// Renderizar cartão
function renderCard(card, stage, column) {
    const container = document.getElementById(`${stage}-${column}`);
    const cardElement = document.createElement('div');
    cardElement.className = 'card';
    cardElement.draggable = true;
    cardElement.dataset.cardId = card.id;
    cardElement.dataset.stage = stage;
    cardElement.dataset.column = column;
    
    cardElement.innerHTML = `
        <div class="card-id">${card.id}</div>
        <div class="card-info">
            <span class="card-status">${getStageDisplayName(stage)}</span>
            <span class="card-time">${formatTime(card.movedAt)}</span>
        </div>
    `;
    
    // Adicionar eventos de drag
    cardElement.addEventListener('dragstart', handleDragStart);
    cardElement.addEventListener('dragend', handleDragEnd);
    
    container.appendChild(cardElement);
}

// Configurar Drag and Drop
function setupDragAndDrop() {
    const columns = document.querySelectorAll('.cards-container');
    
    columns.forEach(column => {
        column.addEventListener('dragover', handleDragOver);
        column.addEventListener('drop', handleDrop);
        column.addEventListener('dragenter', handleDragEnter);
        column.addEventListener('dragleave', handleDragLeave);
    });
}

// Eventos de Drag and Drop
function handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.cardId);
    e.target.classList.add('dragging');
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDragEnter(e) {
    e.preventDefault();
    e.currentTarget.parentElement.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.currentTarget.parentElement.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('text/plain');
    const targetColumn = e.currentTarget;
    const targetStage = targetColumn.id.split('-')[0];
    const targetColumnName = targetColumn.id.split('-')[1];
    
    targetColumn.parentElement.classList.remove('drag-over');
    
    if (!canMoveCard(cardId, targetStage, targetColumnName)) {
        showMessage(KANBAN_CONFIG.messages.wipLimitReached, 'error');
        return;
    }
    
    moveCard(cardId, targetStage, targetColumnName);
}

// Verificar se pode adicionar cartão
function canAddCard(stage, column) {
    const currentCount = kanbanData[stage][column].length;
    const limitKey = `${stage}_${column}`;
    const limit = KANBAN_CONFIG.wipLimits[limitKey];
    
    return !limit || currentCount < limit;
}

// Verificar se pode mover cartão
function canMoveCard(cardId, targetStage, targetColumn) {
    const card = findCard(cardId);
    if (!card) return false;
    
    // Se é o mesmo local, permitir
    if (card.stage === targetStage && card.column === targetColumn) {
        return true;
    }
    
    // Verificar limites WIP
    const currentCount = kanbanData[targetStage][targetColumn].length;
    const limitKey = `${targetStage}_${targetColumn}`;
    const limit = KANBAN_CONFIG.wipLimits[limitKey];
    
    return !limit || currentCount < limit;
}

// Mover cartão
function moveCard(cardId, targetStage, targetColumn) {
    const card = findCard(cardId);
    if (!card) return;
    
    // Remover do local atual
    removeCardFromData(card);
    
    // Adicionar ao novo local
    card.stage = targetStage;
    card.column = targetColumn;
    card.movedAt = new Date();
    kanbanData[targetStage][targetColumn].push(card);
    
    // Atualizar DOM
    const cardElement = document.querySelector(`[data-card-id="${cardId}"]`);
    const targetContainer = document.getElementById(`${targetStage}-${targetColumn}`);
    
    // Atualizar dados do elemento
    cardElement.dataset.stage = targetStage;
    cardElement.dataset.column = targetColumn;
    
    // Atualizar conteúdo do cartão
    cardElement.querySelector('.card-status').textContent = getStageDisplayName(targetStage);
    cardElement.querySelector('.card-time').textContent = formatTime(card.movedAt);
    
    // Mover elemento
    targetContainer.appendChild(cardElement);
    
    updateAllCounters();
    checkWipLimits();
    showMessage(KANBAN_CONFIG.messages.cardMoved, 'success');
}

// Encontrar cartão
function findCard(cardId) {
    for (const stage in kanbanData) {
        for (const column in kanbanData[stage]) {
            const card = kanbanData[stage][column].find(c => c.id === cardId);
            if (card) return card;
        }
    }
    return null;
}

// Remover cartão dos dados
function removeCardFromData(card) {
    const stageData = kanbanData[card.stage][card.column];
    const index = stageData.findIndex(c => c.id === card.id);
    if (index > -1) {
        stageData.splice(index, 1);
    }
}

// Atualizar todos os contadores
function updateAllCounters() {
    for (const stage in kanbanData) {
        for (const column in kanbanData[stage]) {
            updateCounter(stage, column);
        }
        updateStageTotal(stage);
    }
}

// Atualizar contador de uma coluna
function updateCounter(stage, column) {
    const count = kanbanData[stage][column].length;
    const counterElement = document.querySelector(`#${stage}-${column}`).parentElement.querySelector('.card-count');
    if (counterElement) {
        counterElement.textContent = count;
    }
}

// Atualizar total da etapa
function updateStageTotal(stage) {
    const total = Object.values(kanbanData[stage]).reduce((sum, column) => sum + column.length, 0);
    const totalElement = document.querySelector(`[data-stage="${stage}"] .total-cards`);
    if (totalElement) {
        totalElement.textContent = `${total} itens`;
    }
}

// Verificar limites WIP e identificar gargalos dinamicamente
function checkWipLimits() {
    let bottlenecks = [];
    
    for (const stage in kanbanData) {
        let stageBottleneck = false;
        
        for (const column in kanbanData[stage]) {
            const count = kanbanData[stage][column].length;
            const limitKey = `${stage}_${column}`;
            const limit = KANBAN_CONFIG.wipLimits[limitKey];
            
            if (limit) {
                const columnElement = document.querySelector(`#${stage}-${column}`).parentElement;
                
                columnElement.classList.remove('at-limit', 'over-limit');
                
                if (count >= limit) {
                    columnElement.classList.add('over-limit');
                    stageBottleneck = true;
                } else if (count >= limit * 0.8) {
                    columnElement.classList.add('at-limit');
                }
            }
        }
        
        // Atualizar indicador de gargalo da etapa
        const stageSection = document.querySelector(`[data-stage="${stage}"]`);
        const stageTitle = stageSection.querySelector('.stage-title');
        const stageStats = stageSection.querySelector('.stage-stats');
        
        // Remover classes e elementos de gargalo existentes
        stageSection.classList.remove('bottleneck');
        const existingIcon = stageTitle.querySelector('.bottleneck-icon');
        if (existingIcon) existingIcon.remove();
        const existingIndicator = stageStats.querySelector('.bottleneck-indicator');
        if (existingIndicator) existingIndicator.remove();
        
        // Adicionar indicadores se há gargalo
        if (stageBottleneck) {
            stageSection.classList.add('bottleneck');
            
            // Adicionar ícone de gargalo no título
            const bottleneckIcon = document.createElement('i');
            bottleneckIcon.className = 'fas fa-exclamation-triangle bottleneck-icon';
            stageTitle.appendChild(bottleneckIcon);
            
            // Adicionar indicador de gargalo nas estatísticas
            const bottleneckIndicator = document.createElement('span');
            bottleneckIndicator.className = 'bottleneck-indicator';
            bottleneckIndicator.textContent = 'GARGALO';
            stageStats.appendChild(bottleneckIndicator);
            
            bottlenecks.push(stage);
        }
    }
    
    // Atualizar alerta global de gargalo no header
    updateGlobalBottleneckAlert(bottlenecks);
}

// Atualizar alerta global de gargalo no header
function updateGlobalBottleneckAlert(bottlenecks) {
    const alertElement = document.querySelector('.bottleneck-alert span');
    
    if (bottlenecks.length === 0) {
        alertElement.textContent = 'Nenhum gargalo detectado';
        alertElement.parentElement.style.background = '#d4edda';
        alertElement.parentElement.style.color = '#155724';
        alertElement.parentElement.querySelector('i').style.color = '#28a745';
    } else if (bottlenecks.length === 1) {
        const stageName = KANBAN_CONFIG.stages[bottlenecks[0]].name;
        alertElement.textContent = `Gargalo: ${stageName}`;
        alertElement.parentElement.style.background = '#fed7d7';
        alertElement.parentElement.style.color = '#c53030';
        alertElement.parentElement.querySelector('i').style.color = '#e53e3e';
    } else {
        const stageNames = bottlenecks.map(stage => KANBAN_CONFIG.stages[stage].name).join(', ');
        alertElement.textContent = `Múltiplos gargalos: ${stageNames}`;
        alertElement.parentElement.style.background = '#fed7d7';
        alertElement.parentElement.style.color = '#c53030';
        alertElement.parentElement.querySelector('i').style.color = '#e53e3e';
    }
}

// Simulação de produção
function simulateProduction() {
    showMessage('Processando todos os quadros disponíveis...', 'info');
    
    let totalProcessed = 0;
    let processedByStage = {
        corte: 0,
        pintura: 0,
        montagem: 0
    };

    // Processar todos os quadros em cada etapa
    ['corte', 'pintura', 'montagem'].forEach(stage => {
        // Mover todos os quadros "Em Progresso" para "Concluído"
        const inProgressCards = [...kanbanData[stage].inProgress];
        inProgressCards.forEach(card => {
            moveCard(card.id, stage, 'done');
            processedByStage[stage]++;
            totalProcessed++;
        });

        // Mover quadros "A Fazer" para "Em Progresso" respeitando limites WIP
        const todoCards = [...kanbanData[stage].todo];
        const maxWip = KANBAN_CONFIG.wipLimits[`${stage}_inProgress`] || 999;
        const currentInProgress = kanbanData[stage].inProgress.length;
        const availableSlots = maxWip - currentInProgress;

        for (let i = 0; i < Math.min(todoCards.length, availableSlots); i++) {
            moveCard(todoCards[i].id, stage, 'inProgress');
            processedByStage[stage]++;
            totalProcessed++;
        }
    });

    // Mover quadros concluídos para próxima etapa
    if (kanbanData.corte.done.length > 0) {
        const corteCards = [...kanbanData.corte.done];
        corteCards.forEach(card => {
            if (canAddCard('pintura', 'todo')) {
                moveCard(card.id, 'pintura', 'todo');
            }
        });
    }

    if (kanbanData.pintura.done.length > 0) {
        const pinturaCards = [...kanbanData.pintura.done];
        pinturaCards.forEach(card => {
            if (canAddCard('montagem', 'todo')) {
                moveCard(card.id, 'montagem', 'todo');
            }
        });
    }

    // Adicionar novos quadros automaticamente no corte
    for (let i = 0; i < 3; i++) {
        if (canAddCard('corte', 'todo')) {
            addCard('corte', 'todo');
        }
    }

    // Atualizar contadores e verificar limites
    updateAllCounters();
    checkWipLimits();

    // Mostrar feedback após um pequeno delay
    setTimeout(() => {
        showProductionFeedback(totalProcessed, processedByStage);
    }, 500);
}

function showProductionFeedback(total, byStage) {
    const feedback = document.createElement('div');
    feedback.className = 'production-feedback';
    feedback.innerHTML = `
        <div class="feedback-content">
            <h4>✅ Simulação Concluída!</h4>
            <p><strong>${total} quadros processados</strong></p>
            <div class="stage-details">
                <div>🔧 Corte: ${byStage.corte} quadros</div>
                <div>🎨 Pintura: ${byStage.pintura} quadros</div>
                <div>🔩 Montagem: ${byStage.montagem} quadros</div>
            </div>
        </div>
    `;
    
    // Adicionar estilos inline para o feedback
    feedback.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
        font-family: Arial, sans-serif;
    `;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        .feedback-content h4 {
            margin: 0 0 10px 0;
            font-size: 16px;
        }
        .feedback-content p {
            margin: 0 0 15px 0;
            font-size: 14px;
        }
        .stage-details div {
            margin: 5px 0;
            font-size: 13px;
            opacity: 0.9;
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(feedback);

    // Remover após 4 segundos
    setTimeout(() => {
        feedback.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (feedback.parentNode) {
                feedback.parentNode.removeChild(feedback);
            }
        }, 300);
    }, 4000);
}

// Simular movimento de cartões
function simulateCardMovement() {
    // Mover cartões do corte
    moveCardsInStage('corte');
    
    setTimeout(() => {
        // Tentar mover cartões para pintura (pode ser bloqueado por WIP)
        moveCardsToNextStage('corte', 'pintura');
    }, 1000);
    
    setTimeout(() => {
        // Mover cartões na pintura
        moveCardsInStage('pintura');
    }, 2000);
    
    setTimeout(() => {
        // Mover cartões para montagem
        moveCardsToNextStage('pintura', 'montagem');
    }, 3000);
    
    setTimeout(() => {
        // Mover cartões na montagem
        moveCardsInStage('montagem');
    }, 4000);
}

// Mover cartões dentro de uma etapa
function moveCardsInStage(stage) {
    // Todo -> InProgress
    if (kanbanData[stage].todo.length > 0 && canMoveCard(kanbanData[stage].todo[0].id, stage, 'inProgress')) {
        const card = kanbanData[stage].todo[0];
        moveCard(card.id, stage, 'inProgress');
    }
    
    // InProgress -> Done
    if (kanbanData[stage].inProgress.length > 0) {
        const card = kanbanData[stage].inProgress[0];
        moveCard(card.id, stage, 'done');
    }
}

// Mover cartões para próxima etapa
function moveCardsToNextStage(fromStage, toStage) {
    if (kanbanData[fromStage].done.length > 0 && canMoveCard(kanbanData[fromStage].done[0].id, toStage, 'todo')) {
        const card = kanbanData[fromStage].done[0];
        moveCard(card.id, toStage, 'todo');
    }
}

// Limpar quadro
function clearBoard() {
    if (confirm('Tem certeza que deseja limpar todo o quadro?')) {
        // Limpar dados
        kanbanData = {
            corte: { todo: [], inProgress: [], done: [] },
            pintura: { todo: [], inProgress: [], done: [] },
            montagem: { todo: [], inProgress: [], done: [] }
        };
        
        // Limpar DOM
        document.querySelectorAll('.cards-container').forEach(container => {
            container.innerHTML = '';
        });
        
        cardCounter = 1;
        updateAllCounters();
        checkWipLimits();
        showMessage('Quadro limpo com sucesso!', 'success');
    }
}

// Análise de gargalo
function showBottleneckAnalysis() {
    const analysis = generateBottleneckAnalysis();
    document.getElementById('analysis-content').innerHTML = analysis;
    document.getElementById('analysis-modal').style.display = 'block';
}

// Gerar análise de gargalo dinâmica
function generateBottleneckAnalysis() {
    const corteTotal = Object.values(kanbanData.corte).reduce((sum, column) => sum + column.length, 0);
    const pinturaTotal = Object.values(kanbanData.pintura).reduce((sum, column) => sum + column.length, 0);
    const montagemTotal = Object.values(kanbanData.montagem).reduce((sum, column) => sum + column.length, 0);
    
    // Identificar gargalos atuais
    let bottlenecks = [];
    let bottleneckDetails = {};
    
    for (const stage in kanbanData) {
        let stageBottleneck = false;
        let stageDetails = {
            waiting: kanbanData[stage].todo.length,
            inProgress: kanbanData[stage].inProgress.length,
            total: Object.values(kanbanData[stage]).reduce((sum, column) => sum + column.length, 0)
        };
        
        for (const column in kanbanData[stage]) {
            const count = kanbanData[stage][column].length;
            const limitKey = `${stage}_${column}`;
            const limit = KANBAN_CONFIG.wipLimits[limitKey];
            
            if (limit && count >= limit) {
                stageBottleneck = true;
            }
        }
        
        if (stageBottleneck) {
            bottlenecks.push(stage);
            bottleneckDetails[stage] = stageDetails;
        }
    }
    
    let analysisHtml = `
        <h3>Situação Atual</h3>
        <div style="margin: 20px 0;">
            <p><strong>Corte:</strong> ${corteTotal} quadros</p>
            <p><strong>Pintura:</strong> ${pinturaTotal} quadros</p>
            <p><strong>Montagem:</strong> ${montagemTotal} quadros</p>
        </div>
    `;
    
    if (bottlenecks.length === 0) {
        analysisHtml += `
            <h3>✅ Análise do Fluxo</h3>
            <div style="margin: 20px 0; color: #155724; background: #d4edda; padding: 15px; border-radius: 8px;">
                <p><strong>🎉 Nenhum gargalo detectado!</strong></p>
                <p>Todos os limites WIP estão sendo respeitados.</p>
                <p>O fluxo está equilibrado entre as etapas.</p>
            </div>
        `;
    } else {
        analysisHtml += `
            <h3>⚠️ Análise do Gargalo</h3>
            <div style="margin: 20px 0;">
        `;
        
        bottlenecks.forEach(stage => {
            const stageName = KANBAN_CONFIG.stages[stage].name;
            const details = bottleneckDetails[stage];
            
            analysisHtml += `
                <div style="background: #fed7d7; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
                    <p><strong>Gargalo Identificado:</strong> ${stageName}</p>
                    <p><strong>Acúmulo:</strong> ${details.waiting} quadros aguardando</p>
                    <p><strong>Em Progresso:</strong> ${details.inProgress} quadros</p>
                    <p><strong>Total na Etapa:</strong> ${details.total} quadros</p>
                </div>
            `;
        });
        
        analysisHtml += `</div>`;
    }
    
    analysisHtml += `
        <h3>Como o Kanban Resolve Gargalos</h3>
        <div style="margin: 20px 0;">
            <p>• <strong>Limites WIP:</strong> Impede acúmulo excessivo em qualquer etapa</p>
            <p>• <strong>Visibilidade:</strong> Mostra claramente onde estão os problemas</p>
            <p>• <strong>Controle de Fluxo:</strong> Força etapas anteriores a parar quando há sobrecarga</p>
            <p>• <strong>Detecção Automática:</strong> Identifica gargalos dinamicamente</p>
            <p>• <strong>Foco na Resolução:</strong> Direciona esforços para resolver os gargalos</p>
        </div>
        
        <h3>Recomendações</h3>
        <div style="margin: 20px 0;">
    `;
    
    if (bottlenecks.length === 0) {
        analysisHtml += `
            <p>• Manter monitoramento contínuo dos limites WIP</p>
            <p>• Considerar otimizações para aumentar throughput</p>
            <p>• Documentar as práticas que mantêm o fluxo equilibrado</p>
        `;
    } else {
        analysisHtml += `
            <p>• Aumentar capacidade nas etapas com gargalo</p>
            <p>• Implementar melhorias nos processos gargalo</p>
            <p>• Considerar redistribuição de recursos</p>
            <p>• Monitorar métricas de fluxo continuamente</p>
        `;
    }
    
    analysisHtml += `
        </div>
    `;
    
    return analysisHtml;
}

// Painel de configuração
function toggleConfigPanel() {
    const panel = document.getElementById('config-panel');
    panel.classList.toggle('active');
}

// Atualizar configuração
function updateConfig(key, value) {
    switch(key) {
        case 'title':
            KANBAN_CONFIG.title = value;
            document.getElementById('main-title').textContent = value;
            break;
        case 'subtitle':
            KANBAN_CONFIG.subtitle = value;
            document.getElementById('subtitle').textContent = value;
            break;
        case 'productionTarget':
            KANBAN_CONFIG.messages.productionTarget = value;
            document.getElementById('production-target').textContent = value;
            break;
    }
}

// Fechar modal
function closeModal() {
    document.getElementById('analysis-modal').style.display = 'none';
}

// Utilitários
function getStageDisplayName(stage) {
    return KANBAN_CONFIG.stages[stage].name;
}

function formatTime(date) {
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function showMessage(message, type) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Estilos inline para a notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    
    // Cores por tipo
    switch(type) {
        case 'success':
            notification.style.background = '#48bb78';
            break;
        case 'error':
            notification.style.background = '#e53e3e';
            break;
        case 'info':
            notification.style.background = '#4299e1';
            break;
        default:
            notification.style.background = '#4a5568';
    }
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Adicionar estilos de animação para notificações
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

