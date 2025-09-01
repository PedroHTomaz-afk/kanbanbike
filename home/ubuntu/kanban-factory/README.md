# Sistema Kanban - Fábrica de Bicicletas

## 📋 Visão Geral

Este protótipo de sistema Kanban foi desenvolvido para resolver o gargalo de produção em uma fábrica de bicicletas que produz 200 unidades por semana, mas enfrenta acúmulo de até 50 quadros sem pintar no setor de pintura.

## 🎯 Objetivo

Demonstrar como um sistema Kanban pode equilibrar o fluxo de produção através das etapas:
**Corte → Pintura → Montagem Final**

## 🚀 Acesso ao Protótipo

**URL Pública:** https://8000-il3bszpasgciwjmznq6wp-497a7ecb.manus.computer

## ⚙️ Funcionalidades Principais

### 1. **Visualização do Fluxo de Trabalho**
- Três seções principais: Corte, Pintura e Montagem Final
- Cada seção possui colunas: A Fazer, Em Progresso, Concluído
- Contadores em tempo real de cartões por coluna
- Indicadores visuais de gargalo (seção Pintura destacada em vermelho)

### 2. **Controle de Limites WIP (Work In Progress)**
- **Corte - Em Progresso:** Limite de 15 quadros
- **Pintura - A Fazer:** Limite de 20 quadros (crítico)
- **Pintura - Em Progresso:** Limite de 10 quadros (crítico)
- **Montagem - Em Progresso:** Limite de 12 quadros
- Alertas visuais quando limites são atingidos

### 3. **Drag and Drop Interativo**
- Arraste cartões entre colunas
- Validação automática de limites WIP
- Prevenção de movimentos que violem as regras
- Feedback visual durante o arraste

### 4. **Edição de Strings em Tempo Real**
- Painel de configuração acessível via botão "Editar Configurações"
- Campos editáveis:
  - Título Principal
  - Subtítulo
  - Meta de Produção
- Atualização instantânea na interface

### 5. **Simulação de Produção**
- Botão "Simular Produção" adiciona novos quadros automaticamente
- Movimento automático de cartões entre etapas
- Demonstra como os limites WIP impedem acúmulo excessivo

### 6. **Análise de Gargalo**
- Modal detalhado com análise da situação atual
- Identificação clara do gargalo (Setor de Pintura)
- Explicação de como o Kanban resolve o problema
- Recomendações práticas para melhoria

## 🔧 Como o Kanban Resolve o Gargalo

### **Problema Original:**
- 200 bicicletas/semana de meta
- 50 quadros acumulados na pintura
- Fluxo desbalanceado

### **Solução Kanban:**

#### 1. **Limites WIP (Work In Progress)**
- Impede acúmulo excessivo na pintura
- Força o setor de Corte a parar quando Pintura está sobrecarregada
- Limites críticos: 20 na fila + 10 em progresso = máximo 30 quadros na pintura

#### 2. **Visibilidade Total**
- Mostra claramente onde estão os problemas
- Contadores em tempo real
- Alertas visuais de gargalo

#### 3. **Controle de Fluxo**
- Pull system: próxima etapa "puxa" trabalho da anterior
- Evita superprodução
- Sincroniza o ritmo entre etapas

#### 4. **Foco na Resolução**
- Direciona esforços para resolver o gargalo
- Métricas claras para tomada de decisão
- Melhoria contínua baseada em dados

## 💻 Estrutura Técnica

### **Arquivos Principais:**
- `index.html` - Estrutura da interface
- `styles.css` - Estilos visuais e responsividade
- `script.js` - Lógica de funcionamento
- `config.js` - Configurações editáveis

### **Tecnologias Utilizadas:**
- HTML5 semântico
- CSS3 com Flexbox/Grid
- JavaScript ES6+
- Drag and Drop API
- Responsive Design

## 🎨 Personalização de Strings

O sistema permite edição fácil de strings através de duas abordagens:

### **1. Interface Gráfica (Recomendada)**
- Clique em "Editar Configurações"
- Modifique os campos desejados
- Alterações aplicadas instantaneamente

### **2. Edição de Código**
Modifique o arquivo `config.js`:

```javascript
const KANBAN_CONFIG = {
    title: "Seu Título Personalizado",
    subtitle: "Seu Subtítulo",
    messages: {
        productionTarget: "Sua Meta Personalizada"
    }
    // ... outras configurações
};
```

## 📊 Métricas e Indicadores

### **Contadores Automáticos:**
- Total de itens por etapa
- Itens por coluna
- Limites WIP em tempo real

### **Alertas Visuais:**
- 🔴 Vermelho: Limite WIP excedido
- 🟠 Laranja: Próximo ao limite (80% da capacidade)
- ⚠️ Ícone de alerta: Gargalo identificado

## 🚀 Como Usar

### **1. Visualização Inicial**
- O sistema carrega com 45 quadros simulando o gargalo
- Observe a seção Pintura destacada em vermelho

### **2. Testando Funcionalidades**
- **Arrastar cartões:** Clique e arraste entre colunas
- **Adicionar quadros:** Use o botão "Adicionar Quadro" no Corte
- **Simular produção:** Clique "Simular Produção" para ver movimento automático
- **Analisar gargalo:** Clique "Análise de Gargalo" para relatório detalhado

### **3. Personalizando**
- Clique "Editar Configurações" para modificar textos
- Experimente diferentes títulos e metas

## 📱 Responsividade

O sistema é totalmente responsivo e funciona em:
- 💻 Desktop (layout em grid)
- 📱 Mobile (layout em coluna única)
- 📟 Tablet (layout adaptativo)

## 🔍 Demonstração do Gargalo

### **Situação Inicial:**
- Corte: 5 quadros
- **Pintura: 35 quadros (GARGALO!)**
  - 25 aguardando (excede limite de 20)
  - 10 em progresso (no limite máximo)
- Montagem: 5 quadros

### **Como o Sistema Previne:**
1. Tenta adicionar mais quadros na pintura → **BLOQUEADO**
2. Corte não pode enviar mais trabalho → **FLUXO CONTROLADO**
3. Foco direcionado para resolver a pintura → **MELHORIA DIRECIONADA**

## 🎯 Benefícios Demonstrados

✅ **Visibilidade:** Gargalo claramente identificado
✅ **Controle:** Limites WIP impedem acúmulo
✅ **Fluxo:** Sincronização entre etapas
✅ **Foco:** Esforços direcionados ao gargalo
✅ **Flexibilidade:** Configurações editáveis
✅ **Interatividade:** Drag-and-drop intuitivo

## 🔧 Instalação Local

```bash
# Clone ou baixe os arquivos
cd kanban-factory

# Inicie um servidor HTTP
python3 -m http.server 8000

# Acesse http://localhost:8000
```

## 📞 Suporte

Este protótipo demonstra os conceitos fundamentais de Kanban aplicados ao problema específico do gargalo na pintura. Para implementação em produção, considere:

- Integração com sistemas ERP
- Banco de dados para persistência
- Autenticação e controle de acesso
- Relatórios avançados
- Notificações automáticas

---

**Desenvolvido para demonstrar como o Kanban resolve gargalos de produção através de controle visual de fluxo e limites WIP.**

