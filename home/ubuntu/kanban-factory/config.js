// Configuração de strings editáveis do Kanban
const KANBAN_CONFIG = {
    title: "Sistema Kanban - Fábrica de Bicicletas",
    subtitle: "Controle de Fluxo: Corte → Pintura → Montagem Final",
    
    // Configurações das etapas
    stages: {
        corte: {
            name: "CORTE",
            color: "#3B82F6", // Azul
            columns: {
                todo: "A Fazer",
                inProgress: "Em Progresso", 
                done: "Concluído"
            }
        },
        pintura: {
            name: "PINTURA",
            color: "#EF4444", // Vermelho (destaque para gargalo)
            columns: {
                todo: "A Fazer",
                inProgress: "Em Progresso",
                done: "Concluído"
            }
        },
        montagem: {
            name: "MONTAGEM FINAL",
            color: "#10B981", // Verde
            columns: {
                todo: "A Fazer", 
                inProgress: "Em Progresso",
                done: "Concluído"
            }
        }
    },
    
    // Limites WIP (Work In Progress)
    wipLimits: {
        pintura_todo: 20,
        pintura_inProgress: 10,
        corte_inProgress: 15,
        montagem_inProgress: 12
    },
    
    // Mensagens do sistema
    messages: {
        wipLimitReached: "Limite WIP atingido! Não é possível adicionar mais itens.",
        cardMoved: "Cartão movido com sucesso!",
        productionTarget: "Meta: 200 bicicletas/semana"
    }
};

