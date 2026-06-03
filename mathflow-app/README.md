# INTEGRA+ (MathFlow App)

O **INTEGRA+** é um aplicativo web educacional interativo projetado para ajudar estudantes e professores a resolver, visualizar e compreender o cálculo de integrais. A plataforma fornece explicações detalhadas passo a passo, gráficos dinâmicos de área e um Modo Tutor interativo guiado por IA.

---

## 🚀 Principais Recursos

1. **Resolução de Integrais com Explicações Passo a Passo:** Veja a decomposição didática das etapas de resolução de integrais clássicas e personalizadas.
2. **Visualização Geométrica Interativa:** Gráficos interativos (usando `Recharts`) que mostram a área sob a curva em tempo real. Você pode ajustar os limites de integração $a$ e $b$ por meio de sliders e ver o valor numérico recalculado instantaneamente.
3. **Modo Tutor IA Interativo:** Um chat interativo de perguntas e respostas que guia o estudante de forma pedagógica através do raciocínio da resolução, fornecendo feedbacks específicos para respostas corretas e incorretas.
4. **Interpretador NLP (Linguagem Natural):** Suporte para digitação de comandos informais em português (ex: *"calcule a integral de seno de x"* ou *"raiz quadrada de x"*), que são traduzidos automaticamente em termos matemáticos válidos.
5. **Renderização Matemática Nativa (KaTeX):** Visualização de fórmulas com a notação matemática padrão de livros didáticos (incluindo frações verticais com numerador sobre o denominador, símbolos de integrais e formatação nacional como `sen(x)` e `tg(x)`).
6. **Suporte a Integrais Parciais / Multi-variáveis:** Permite processar e renderizar funções com múltiplas variáveis (como `2x + y` em relação a `x`), tratando as demais como parâmetros constantes.

---

## 🛠️ Como Instalar e Rodar a Aplicação

Certifique-se de ter o **Node.js** instalado em sua máquina.

### 1. Clonar ou navegar até a pasta do projeto
No seu terminal, certifique-se de que está na pasta raiz do aplicativo:
```bash
cd mathflow-app
```

### 2. Instalar as dependências
Instale todos os pacotes necessários (React, Vite, Math.js, Recharts, KaTeX, etc.):
```bash
npm install
```

### 3. Iniciar o servidor de desenvolvimento
Execute o comando abaixo para iniciar a aplicação localmente:
```bash
npm run dev
```

Após iniciar, o terminal exibirá o endereço local. Abra o navegador no link:
👉 **[http://localhost:5173/](http://localhost:5173/)**

---

## 📦 Scripts Disponíveis

* **`npm run dev`**: Inicia o servidor Vite local com recarregamento rápido em tempo real (HMR).
* **`npm run build`**: Compila a aplicação para produção, gerando arquivos otimizados na pasta `dist/`.
* **`npm run lint`**: Executa o linter (ESLint) para verificar e manter a qualidade do padrão do código.
* **`npm run preview`**: Abre localmente a versão compilada de produção para testes de desempenho.

---

## 📁 Estrutura de Código Relevante

* **[App.jsx](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/App.jsx):** Componente principal com a UI da aplicação, controle de abas (Resolver e Histórico), sliders dinâmicos, gráficos e gerenciador de carregamento.
* **[mathSolver.js](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/mathSolver.js):** Mecanismo de resolução matemática que integra o `mathjs`, higieniza linguagem natural (NLP), resolve aproximações numéricas por trapézios e gera os pontos do gráfico.
* **[TutorChat.jsx](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/TutorChat.jsx):** Interface de conversação do Modo Tutor que gerencia o fluxo de etapas interativas de perguntas e respostas.
