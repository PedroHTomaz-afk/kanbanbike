# 📝 Guia Completo: Como Editar Strings no Sistema Kanban

## 🎯 Visão Geral

O sistema Kanban foi projetado para permitir fácil personalização de textos e configurações. Este guia mostra todas as formas de editar strings no sistema.

## 🖱️ Método 1: Interface Gráfica (Mais Fácil)

### **Passo a Passo:**

1. **Abra o sistema Kanban** no navegador
2. **Clique no botão "Editar Configurações"** (canto superior direito)
3. **Edite os campos disponíveis:**
   - **Título Principal:** Nome do sistema/empresa
   - **Subtítulo:** Descrição do fluxo de trabalho
   - **Meta de Produção:** Objetivo de produção
4. **As alterações são aplicadas instantaneamente**
5. **Clique "Fechar"** para sair do painel

### **Campos Editáveis via Interface:**
- ✏️ Título Principal
- ✏️ Subtítulo
- ✏️ Meta de Produção

## 💻 Método 2: Edição de Código (Mais Flexível)

### **Arquivo: `config.js`**

Este arquivo contém todas as configurações de strings do sistema:

```javascript
const KANBAN_CONFIG = {
    // TÍTULOS PRINCIPAIS
    title: "Sistema Kanban - Fábrica de Bicicletas",
    subtitle: "Controle de Fluxo: Corte → Pintura → Montagem Final",
    
    // CONFIGURAÇÕES DAS ETAPAS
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
            color: "#EF4444", // Vermelho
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
    
    // LIMITES WIP
    wipLimits: {
        pintura_todo: 20,
        pintura_inProgress: 10,
        corte_inProgress: 15,
        montagem_inProgress: 12
    },
    
    // MENSAGENS DO SISTEMA
    messages: {
        wipLimitReached: "Limite WIP atingido! Não é possível adicionar mais itens.",
        cardMoved: "Cartão movido com sucesso!",
        productionTarget: "Meta: 200 bicicletas/semana"
    }
};
```

## 🔧 Strings Editáveis por Categoria

### **1. Títulos e Cabeçalhos**
```javascript
title: "SEU TÍTULO AQUI",
subtitle: "SEU SUBTÍTULO AQUI",
```

### **2. Nomes das Etapas**
```javascript
stages: {
    corte: {
        name: "SEU NOME PARA CORTE",
    },
    pintura: {
        name: "SEU NOME PARA PINTURA",
    },
    montagem: {
        name: "SEU NOME PARA MONTAGEM",
    }
}
```

### **3. Nomes das Colunas**
```javascript
columns: {
    todo: "Seu Nome para A Fazer",
    inProgress: "Seu Nome para Em Progresso",
    done: "Seu Nome para Concluído"
}
```

### **4. Mensagens do Sistema**
```javascript
messages: {
    wipLimitReached: "Sua mensagem de limite atingido",
    cardMoved: "Sua mensagem de sucesso",
    productionTarget: "Sua meta personalizada"
}
```

### **5. Limites WIP**
```javascript
wipLimits: {
    pintura_todo: 20,        // Limite para Pintura - A Fazer
    pintura_inProgress: 10,  // Limite para Pintura - Em Progresso
    corte_inProgress: 15,    // Limite para Corte - Em Progresso
    montagem_inProgress: 12  // Limite para Montagem - Em Progresso
}
```

## 🎨 Personalizações Avançadas

### **Cores das Etapas**
```javascript
stages: {
    corte: {
        color: "#3B82F6", // Azul - altere para sua cor
    },
    pintura: {
        color: "#EF4444", // Vermelho - altere para sua cor
    },
    montagem: {
        color: "#10B981", // Verde - altere para sua cor
    }
}
```

### **Códigos de Cores Sugeridos:**
- 🔵 Azul: `#3B82F6`
- 🔴 Vermelho: `#EF4444`
- 🟢 Verde: `#10B981`
- 🟠 Laranja: `#F59E0B`
- 🟣 Roxo: `#8B5CF6`
- 🟤 Marrom: `#A3A3A3`

## 📝 Exemplos de Personalização

### **Exemplo 1: Fábrica de Móveis**
```javascript
const KANBAN_CONFIG = {
    title: "Sistema Kanban - Fábrica de Móveis",
    subtitle: "Controle de Fluxo: Corte → Montagem → Acabamento",
    
    stages: {
        corte: {
            name: "CORTE DE MADEIRA",
            color: "#8B4513",
        },
        pintura: {
            name: "MONTAGEM",
            color: "#FF8C00",
        },
        montagem: {
            name: "ACABAMENTO",
            color: "#228B22",
        }
    },
    
    messages: {
        productionTarget: "Meta: 150 móveis/semana"
    }
};
```

### **Exemplo 2: Software Development**
```javascript
const KANBAN_CONFIG = {
    title: "Kanban Board - Desenvolvimento de Software",
    subtitle: "Fluxo: Desenvolvimento → Testes → Produção",
    
    stages: {
        corte: {
            name: "DESENVOLVIMENTO",
            columns: {
                todo: "Backlog",
                inProgress: "Em Desenvolvimento",
                done: "Desenvolvido"
            }
        },
        pintura: {
            name: "TESTES",
            columns: {
                todo: "Para Testar",
                inProgress: "Testando",
                done: "Testado"
            }
        },
        montagem: {
            name: "PRODUÇÃO",
            columns: {
                todo: "Para Deploy",
                inProgress: "Deployando",
                done: "Em Produção"
            }
        }
    }
};
```

## 🔄 Como Aplicar as Mudanças

### **Método 1: Via Interface**
1. Faça as alterações no painel de configuração
2. As mudanças são aplicadas automaticamente

### **Método 2: Via Código**
1. Edite o arquivo `config.js`
2. Salve o arquivo
3. Recarregue a página no navegador (F5 ou Ctrl+R)

## ⚠️ Dicas Importantes

### **✅ Boas Práticas:**
- Use nomes curtos e descritivos
- Mantenha consistência nos termos
- Teste as alterações após cada mudança
- Faça backup do arquivo original

### **❌ Evite:**
- Nomes muito longos (podem quebrar o layout)
- Caracteres especiais que podem causar erros
- Alterar a estrutura do objeto JavaScript
- Remover campos obrigatórios

## 🛠️ Solução de Problemas

### **Problema: Alterações não aparecem**
**Solução:** Recarregue a página (F5 ou Ctrl+R)

### **Problema: Erro de JavaScript**
**Solução:** Verifique se não há erros de sintaxe no `config.js`

### **Problema: Layout quebrado**
**Solução:** Use nomes mais curtos ou ajuste o CSS

## 📞 Suporte Adicional

Para personalizações mais avançadas, você pode:
- Modificar o arquivo `styles.css` para ajustar aparência
- Editar `index.html` para alterar estrutura
- Modificar `script.js` para alterar comportamentos

---

**Este sistema foi projetado para ser facilmente personalizável. Experimente diferentes configurações para adaptar às suas necessidades!**

