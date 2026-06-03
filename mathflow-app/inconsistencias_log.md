# Log de Inconsistências Corrigidas - MathFlow App

Este arquivo documenta as inconsistências e bugs detectados no código-fonte do **MathFlow App** e as respectivas resoluções aplicadas.

---

## 1. Inconsistência Matemática no Diferencial da Substituição U
- **Arquivo afetado:** [mathSolver.js](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/mathSolver.js)
- **Descrição do Problema:** A expressão `result = result.replace(/\s+dx(?![a-z_])/g, '')` no formatador `formatFriendlyResult` removia de maneira gulosa qualquer ocorrência de `dx` precedido por espaço. Em passos didáticos de diferenciação como `du = \cos(x) dx`, o formatador incorretamente removia o `dx` final, gerando a expressão matematicamente incorreta `du = cos(x)`.
- **Resolução:** Modificado o comportamento de remoção de `dx` para preservar o termo se a expressão original possuir um símbolo de integral (`∫`) ou se for caracterizada como uma equação diferencial (`du =` ou `dx =`).

---

## 2. Vazamento de Timers e Condição de Corrida no Botão de Resolução
- **Arquivo afetado:** [App.jsx](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/App.jsx)
- **Descrição do Problema:** A função `handleSolve` retornava uma função de retorno (cleanup) contendo chamadas para `clearTimeout`. Porém, como `handleSolve` é invocado como um handler de clique regular (e não via hook do React como `useEffect`), o cleanup era totalmente ignorado. Isso fazia com que cliques rápidos e repetidos gerassem múltiplos timeouts concorrentes, misturando textos de carregamento e finalizando loadings de forma inesperada.
- **Resolução:** Foi criado um ref `activeTimersRef` para controlar todos os timers ativos do fluxo de simulação. Agora, antes de disparar qualquer novo timer, a função `clearActiveTimers` cancela todos os timeouts pendentes da execução anterior. Também foi adicionado um cleanup no desmonte do componente para evitar vazamento de memória.

---

## 3. Resultado de Integral Genérica Incorreto (Fallback)
- **Arquivo afetado:** [mathSolver.js](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/mathSolver.js)
- **Descrição do Problema:** No bloco de fallback para expressões desconhecidas, o solucionador definia `latexResult` como a própria integral original adicionada de `+ C` (ex: `\int (\cos(x)) \, dx + C`). Devido à remoção gulosa dos símbolos de integral e do diferencial `dx` no formatador, a tela acabava exibindo um resultado matemático completamente falso (ex: `cos(x) + C` para a integral do cosseno).
- **Resolução:** Alterado a atribuição do resultado genérico analítico para `'F(x) + C'`, que representa a antiderivada geral de forma abstrata e matematicamente precisa.

---

## 4. Sensibilidade e Falha na Busca de Integrais Predefinidas
- **Arquivo afetado:** [mathSolver.js](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/mathSolver.js)
- **Descrição do Problema:** A comparação de queries digitadas com as chaves predefinidas em `solveIntegral` exigia a presença de espaçamentos idênticos e o mesmo caractere de expoente (ex: falhava se digitado `x^2+3x` sem espaços, forçando o fluxo para o solucionador genérico e perdendo o Modo Tutor rico do exemplo cadastrado).
- **Resolução:** Foi implementada uma busca robusta em `solveIntegral` que remove todos os espaços em branco e normaliza caracteres especiais de expoente (como `²` e `³` para `^2` e `^3`) tanto da busca do usuário quanto das chaves cadastradas antes de efetuar a comparação.

---

## 5. Omissão dos Símbolos Didáticos de Integrais nos Passos
- **Arquivo afetado:** [mathSolver.js](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/mathSolver.js)
- **Descrição do Problema:** A função `formatFriendlyResult` removia o símbolo de integral (`\int`) de todas as strings passo a passo, tornando igualdades didáticas confusas e incorretas.
- **Resolução:** O formatador agora traduz `\int` para o caractere unicode `∫` e preserva a estrutura matemática completa da integral nos passos didáticos do painel explicativo.

---

## 6. Erro de Compilação com Múltiplas Variáveis (Integrais Parciais)
- **Arquivo afetado:** [mathSolver.js](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/mathSolver.js)
- **Descrição do Problema:** Ao tentar solucionar integrais parciais (ex: `integral de 2x + y dx`), o compilador do `mathjs` quebrava na fase de validação, pois a variável adicional (como `y`) não estava definida no escopo `{ x: 1 }` passado para a função `evaluate`. Isso impedia a resolução e lançava uma mensagem de erro genérica.
- **Resolução:** Implementada uma análise dinâmica da árvore sintática matemática (`math.parse`) que mapeia todos os símbolos na query do usuário. Variáveis adicionais agora são providenciadas ao escopo dinâmico com valor padrão `1` durante a validação e a geração do gráfico de integração.

---

## 7. Interpretador de Linguagem Natural (NLP) Falho / Falsos Positivos
- **Arquivo afetado:** [mathSolver.js](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/mathSolver.js)
- **Descrição do Problema:** Nomes de funções matemáticas em português (ex: `seno de x`, `raiz quadrada de x`) e comandos textuais (ex: `calcule a integral de`) eram interpretados erroneamente pelo parser do `mathjs` como variáveis independentes em multiplicação implícita (`seno * de * x` ou `calcule * a * integral * de * x^2`). Isso gerava resoluções matemáticas completamente errôneas ou nulas na interface, sem acusar erro explícito.
- **Resolução:** Desenvolvida a função auxiliar `cleanNaturalLanguageQuery` que higieniza comandos, remove sufixos de diferenciação (`de x`, `dx`, etc.) e traduz termos em linguagem natural para a sintaxe suportada pelo `mathjs` antes da compilação.

---

## 8. Nomenclatura de Programação no Resultado Exibido
- **Arquivo afetado:** [mathSolver.js](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/mathSolver.js)
- **Descrição do Problema:** O formatador `formatFriendlyResult` exibia termos como `sin`, `tan`, `arctan` e `*` nos resultados e passos do cálculo. Essa nomenclatura se aproxima da sintaxe de programação e difere do padrão acadêmico nacional, gerando atrito de leitura para o estudante de cálculo.
- **Resolução:** Modificada a substituição de strings em `formatFriendlyResult` para converter `sin` para `sen`, `tan` para `tg`, `arctan` para `arctg` e `*` para `·` (ponto médio da multiplicação).

---

## 9. Ausência de Renderização Matemática Literal (Frações e Integrais)
- **Arquivo afetado:** [App.jsx](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/src/App.jsx)
- **Descrição do Problema:** Fórmulas e passos matemáticos eram mostrados em texto plano aproximado (como `3x²/2`). O usuário solicitou que frações pudessem ser visualizadas literalmente com o numerador sobre o denominador de forma empilhada (com a linha de divisão horizontal clássica da matemática).
- **Resolução:** Instalada a biblioteca `katex` localmente e implementado o componente `MathComponent` no `App.jsx` para renderizar nativamente as strings de LaTeX (que já estavam cadastradas no código) com qualidade de publicação científica. Funções no KaTeX também foram mapeadas para o padrão brasileiro (`sen`, `tg`, etc.).

---

## 10. Manual e Documentação Técnica Inexistentes / Desatualizados
- **Arquivo afetado:** [README.md](file:///d:/MEGA/Apps%20-%20LC/integra-adriel/integra/mathflow-app/README.md)
- **Descrição do Problema:** O arquivo de documentação inicial continha apenas as informações genéricas em inglês do boilerplate do Vite, sem detalhar os recursos de inteligência matemática do app e sem fornecer instruções claras em português para novos desenvolvedores executarem e testarem o projeto.
- **Resolução:** O arquivo foi reescrito integralmente em Português do Brasil, descrevendo as funcionalidades (KaTeX, NLP, Timers, Modo Tutor, Integrais Parciais) e fornecendo o passo a passo completo de execução (`npm install` e `npm run dev`).

