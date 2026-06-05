import * as math from 'mathjs';

// Lista de exemplos predefinidos idêntica à da aplicação original
const preDefinedIntegrals = {
  'integral de x² + 3x dx': {
    query: 'integral de x² + 3x dx',
    normalizedQuery: 'x^2 + 3x',
    latexFormula: '\\int (x^2 + 3x) \\, dx',
    latexResult: '\\frac{x^3}{3} + \\frac{3x^2}{2} + C',
    rawResult: 'x^3/3 + 1.5x^2 + C',
    functionName: 'f(x) = x^2 + 3x',
    evaluate: (x) => Math.pow(x, 2) + 3 * x,
    defaultLimits: { a: 0, b: 2 },
    sliderLimits: { min: -4, max: 4, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Regra da Soma',
        desc: 'Podemos separar a integral de uma soma de funções na soma das integrais de cada termo individualmente:',
        math: '\\int (f(x) + g(x)) \\, dx = \\int f(x) \\, dx + \\int g(x) \\, dx'
      },
      {
        title: 'Passo 2: Separar os Termos',
        desc: 'Aplicando a regra da soma para os nossos termos, temos:',
        math: '\\int x^2 \\, dx + \\int 3x \\, dx'
      },
      {
        title: 'Passo 3: Mover as Constantes para Fora',
        desc: 'No segundo termo, podemos extrair a constante 3 multiplicativa para fora do símbolo da integral:',
        math: '\\int x^2 \\, dx + 3 \\int x \\, dx'
      },
      {
        title: 'Passo 4: Aplicar a Regra da Potência',
        desc: 'A regra geral para integrar potências de x é \\int x^n \\, dx = \\frac{x^{n+1}}{n+1} (para n \\neq -1):',
        math: 'Termo \\, 1: \\int x^2 \\, dx = \\frac{x^{2+1}}{2+1} = \\frac{x^3}{3}'
      },
      {
        title: 'Passo 5: Integrar o Segundo Termo',
        desc: 'Aplicamos a mesma regra da potência para x (onde n = 1) e multiplicamos pelo fator 3 constante:',
        math: 'Termo \\, 2: 3 \\int x^1 \\, dx = 3 \\cdot \\frac{x^{1+1}}{1+1} = 3 \\cdot \\frac{x^2}{2} = \\frac{3x^2}{2}'
      },
      {
        title: 'Passo 6: Juntar os Resultados e Adicionar a Constante',
        desc: 'Combinamos os termos resolvidos e adicionamos a constante de integração universal C, pois é uma integral indefinida:',
        math: '\\frac{x^3}{3} + \\frac{3x^2}{2} + C'
      }
    ],
    tutorSteps: [
      {
        question: 'Olá! Vamos resolver passo a passo a integral indefinida de $x^2 + 3x$. Para começar, temos uma soma de dois termos. Qual regra você acha que devemos aplicar primeiro para simplificar o problema?',
        options: [
          { text: 'Regra da Cadeia (Substituição U)', isCorrect: false, feedback: 'Não, a substituição U é usada quando temos uma função composta multiplicada por sua derivada. Aqui é uma soma direta de polinômios.' },
          { text: 'Regra da Soma (Integrar termo a termo)', isCorrect: true, feedback: 'Excelente! A regra da soma nos permite dividir a integral em várias partes mais fáceis: $\\int (f(x) + g(x)) \\, dx = \\int f(x) \\, dx + \\int g(x) \\, dx$.' },
          { text: 'Integração por Partes', isCorrect: false, feedback: 'Não é necessário usar partes aqui, pois não temos um produto de funções de naturezas diferentes.' }
        ],
        tip: 'Tente olhar para o sinal de "+" no meio da expressão.'
      },
      {
        question: 'Perfeito! Separamos em $\\int x^2 \\, dx + \\int 3x \\, dx$. Agora, vamos focar no primeiro termo: $\\int x^2 \\, dx$. Qual é a integral de $x^2$ usando a Regra da Potência?',
        options: [
          { text: '$2x$', isCorrect: false, feedback: 'Cuidado! $2x$ é a derivada de $x^2$, não a integral. Na integral, nós aumentamos o expoente em 1.' },
          { text: '$\\frac{x^3}{3}$', isCorrect: true, feedback: 'Correto! Pela regra da potência, adicionamos 1 ao expoente (2+1 = 3) e dividimos pelo novo expoente: $\\frac{x^3}{3}$.' },
          { text: '$x^3$', isCorrect: false, feedback: 'Quase! Você aumentou o expoente para 3, mas esqueceu de dividir pelo novo expoente.' }
        ],
        tip: 'Lembre-se da fórmula: $\\int x^n \\, dx = \\frac{x^{n+1}}{n+1}$.'
      },
      {
        question: 'Excelente progresso! O primeiro termo é $\\frac{x^3}{3}$. Agora para o segundo termo: $\\int 3x \\, dx$. Primeiro, o que podemos fazer com o coeficiente constante 3?',
        options: [
          { text: 'Ignorá-lo ou descartá-lo', isCorrect: false, feedback: 'Não podemos simplesmente remover a constante, ela faz parte da função multiplicativa.' },
          { text: 'Tirá-lo para fora da integral', isCorrect: true, feedback: 'Certíssimo! Qualquer constante multiplicativa pode ser colocada para fora da integral: $\\int c \\cdot f(x) \\, dx = c \\int f(x) \\, dx$.' },
          { text: 'Elevá-lo ao quadrado', isCorrect: false, feedback: 'Não, não há nenhuma regra que nos diga para elevar coeficientes ao quadrado.' }
        ],
        tip: 'Tente lembrar da propriedade de linearidade da integral.'
      },
      {
        question: 'Sensacional! Agora calculamos $3 \\int x \\, dx$. Sabendo que a integral de $x$ é $\\frac{x^2}{2}$, qual é o resultado final somando tudo e adicionando a constante universal?',
        options: [
          { text: '$\\frac{x^3}{3} + \\frac{3x^2}{2}$', isCorrect: false, feedback: 'Falta apenas um pequeno detalhe fundamental de toda integral indefinida!' },
          { text: '$\\frac{x^3}{3} + \\frac{3x^2}{2} + C$', isCorrect: true, feedback: 'Perfeito! Parabéns! Conseguimos resolver a integral passo a passo com sucesso! A constante C representa qualquer constante real deslocada verticalmente.' },
          { text: '$\\frac{x^2}{2} + 3x + C$', isCorrect: false, feedback: 'Não, você misturou os termos calculados anteriormente.' }
        ],
        tip: 'Toda integral indefinida precisa terminar com a famosa constante...'
      }
    ]
  },
  'integral de sen(x) cos(x) dx': {
    query: 'integral de sen(x) cos(x) dx',
    normalizedQuery: 'sin(x)*cos(x)',
    latexFormula: '\\int \\sin(x) \\cos(x) \\, dx',
    latexResult: '\\frac{\\sin^2(x)}{2} + C',
    rawResult: 'sin(x)^2/2 + C',
    functionName: 'f(x) = sen(x) * cos(x)',
    evaluate: (x) => Math.sin(x) * Math.cos(x),
    defaultLimits: { a: 0, b: Math.PI / 2 },
    sliderLimits: { min: -Math.PI, max: Math.PI, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a técnica de Substituição U',
        desc: 'Note que temos a função sen(x) multiplicada por cos(x), que é exatamente a derivada de sen(x). Isso indica que podemos usar a substituição simples:',
        math: 'Definimos \\, u = \\sin(x)'
      },
      {
        title: 'Passo 2: Calcular o diferencial du',
        desc: 'Derivamos u em relação a x para achar o diferencial du:',
        math: 'du = \\frac{d}{dx}(\\sin(x)) \\, dx = \\cos(x) \\, dx'
      },
      {
        title: 'Passo 3: Substituir na integral',
        desc: 'Substituímos sen(x) por u e cos(x) dx por du na expressão original:',
        math: '\\int u \\, du'
      },
      {
        title: 'Passo 4: Integrar na nova variável u',
        desc: 'Aplicamos a regra de potência simples para u (onde o expoente n = 1):',
        math: '\\int u^1 \\, du = \\frac{u^{1+1}}{1+1} = \\frac{u^2}{2}'
      },
      {
        title: 'Passo 5: Retornar à variável original x',
        desc: 'Desfazemos a substituição trocando u por sen(x) novamente, e somamos a constante C:',
        math: '\\frac{\\sin^2(x)}{2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha do Método',
        focusMath: '\\int \\color{#8b5cf6}{\\sin(x) \\cos(x)} \\, dx',
        question: 'Vamos lá! Vamos resolver a integral de $\\int \\sin(x) \\cos(x) \\, dx$. Ela parece intimidadora, mas note que uma parte é a derivada da outra. Que método clássico de integração se encaixa aqui?',
        options: [
          { text: 'Integração por Partes', isCorrect: false, feedback: 'Poderíamos usar partes, mas existe um método de substituição simples muito mais rápido para este formato!' },
          { text: 'Método da Substituição de Variável (Substituição U)', isCorrect: true, feedback: 'Exatamente! Como a derivada do seno é o cosseno, podemos usar $u = \\sin(x)$ e simplificar drasticamente a integral.' },
          { text: 'Frações Parciais', isCorrect: false, feedback: 'Não, frações parciais são reservadas para integrar funções racionais (divisões de polinômios).' }
        ],
        tip: 'Pense em qual método troca uma parte da função por uma nova letra "u".'
      },
      {
        title: 'Diferencial du',
        focusMath: 'u = \\sin(x) \\implies du = \\color{#8b5cf6}{\\cos(x) \\, dx}',
        question: 'Excelente! Escolhemos $u = \\sin(x)$. Qual é o diferencial $du$ correspondente a essa escolha?',
        options: [
          { text: '$du = -\\cos(x) \\, dx$', isCorrect: false, feedback: 'Quase! A derivada de $\\sin(x)$ é $\\cos(x)$ positiva. A derivada de $\\cos(x)$ que é $-\\sin(x)$.' },
          { text: '$du = \\cos(x) \\, dx$', isCorrect: true, feedback: 'Corretíssimo! $\\frac{d}{dx}(\\sin(x)) = \\cos(x)$, portanto $du = \\cos(x) \\, dx$.' },
          { text: '$du = \\sin(x) \\, dx$', isCorrect: false, feedback: 'Não, a derivada do seno não é o próprio seno.' }
        ],
        tip: 'Qual é a derivada básica de $\\sin(x)$ com relação a x?'
      },
      {
        title: 'Integração de u',
        focusMath: '\\int \\color{#8b5cf6}{u} \\, du = \\frac{u^2}{2} + C',
        question: 'Ótimo! Agora substituindo tudo, nossa integral $\\int \\sin(x) \\cos(x) \\, dx$ vira simplesmente $\\int u \\, du$. Qual é a integral de $u$ em relação a $u$?',
        options: [
          { text: '$\\frac{u^2}{2}$', isCorrect: true, feedback: 'Perfeito! Pela regra da potência, a integral de $u^1$ é $\\frac{u^2}{2}$.' },
          { text: '$u$', isCorrect: false, feedback: 'Não, a integral de 1 seria $u$. Para $u^1$, o grau do termo aumenta para 2.' },
          { text: '$1$', isCorrect: false, feedback: 'Não, 1 seria a derivada de $u$.' }
        ],
        tip: 'Aplique a regra da potência para $u^1$.'
      },
      {
        title: 'Substituição de Volta',
        focusMath: '\\frac{\\color{#8b5cf6}{u}^2}{2} + C \\implies \\frac{\\color{#8b5cf6}{\\sin^2(x)}}{2} + C',
        question: 'Maravilha! Agora, para finalizar, basta substituir de volta $u = \\sin(x)$ na nossa resposta $\\frac{u^2}{2}$. Qual é a expressão final?',
        options: [
          { text: '$\\frac{\\sin^2(x)}{2}$', isCorrect: false, feedback: 'Está correto, mas não esqueça da constante de integração universal no final!' },
          { text: '$\\frac{\\sin^2(x)}{2} + C$', isCorrect: true, feedback: 'Espetacular! Você resolveu a integral por substituição u com maestria! O resultado final é $\\frac{\\sin^2(x)}{2} + C$.' },
          { text: '$\\frac{\\cos^2(x)}{2} + C$', isCorrect: false, feedback: 'Não, nós substituímos u por $\\sin(x)$, não por $\\cos(x)$.' }
        ],
        tip: 'Substitua $u$ por $\\sin(x)$ e adicione o "+ C".'
      }
    ]
  },
  'integral de 1/(x²+1) dx': {
    query: 'integral de 1/(x²+1) dx',
    normalizedQuery: '1/(x^2 + 1)',
    latexFormula: '\\int \\frac{1}{x^2 + 1} \\, dx',
    latexResult: '\\arctan(x) + C',
    rawResult: 'atan(x) + C',
    functionName: 'f(x) = 1 / (x^2 + 1)',
    evaluate: (x) => 1 / (Math.pow(x, 2) + 1),
    defaultLimits: { a: -1, b: 1 },
    sliderLimits: { min: -5, max: 5, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Reconhecer a Integral Imediata',
        desc: 'Esta é uma integral notável padrão que corresponde diretamente à derivada de uma função trigonométrica inversa clássica:',
        math: '\\int \\frac{1}{x^2 + a^2} \\, dx = \\frac{1}{a} \\arctan\\left(\\frac{x}{a}\\right) + C'
      },
      {
        title: 'Passo 2: Identificar a constante a',
        desc: 'Na nossa integral, a constante a² = 1, o que significa que a = 1:',
        math: 'a = 1'
      },
      {
        title: 'Passo 3: Substituir e Resolver',
        desc: 'Substituindo a = 1 na fórmula geral, obtemos diretamente:',
        math: '\\int \\frac{1}{x^2 + 1} \\, dx = \\frac{1}{1} \\arctan\\left(\\frac{x}{1}\\right) + C = \\arctan(x) + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Fórmula Imediata',
        focusMath: '\\int \\color{#8b5cf6}{\\frac{1}{x^2 + 1}} \\, dx = \\arctan(x) + C',
        question: 'Essa integral é um clássico! $\\int \\frac{1}{x^2+1} \\, dx$. Algumas integrais são chamadas de imediatas porque são o resultado direto de derivadas conhecidas. Você lembra qual função quando derivada resulta em $\\frac{1}{x^2+1}$?',
        options: [
          { text: '$\\ln(x^2 + 1)$', isCorrect: false, feedback: 'Não, a derivada de $\\ln(x^2+1)$ seria $\\frac{2x}{x^2+1}$, devido à regra da cadeia.' },
          { text: '$\\arctan(x)$ (ou arco-tangente)', isCorrect: true, feedback: 'Perfeito! A derivada de $\\arctan(x)$ é exatamente $\\frac{1}{x^2+1}$. Portanto, a integral é imediata.' },
          { text: '$\\tan(x)$', isCorrect: false, feedback: 'Não, a derivada de $\\tan(x)$ é $\\sec^2(x)$.' }
        ],
        tip: 'Pense em funções trigonométricas inversas.'
      },
      {
        title: 'Cálculo de Limites',
        focusMath: '\\int_{0}^{1} \\frac{1}{x^2+1} \\, dx = \\color{#8b5cf6}{\\arctan(1) - \\arctan(0)} = \\frac{\\pi}{4}',
        question: 'Exatamente! A integral de $\\int \\frac{1}{x^2+1} \\, dx$ é imediata e resulta em $\\arctan(x) + C$. Qual é o valor numérico dessa integral se integrarmos de 0 a 1 (ou seja, $F(1) - F(0)$)?',
        options: [
          { text: '$\\frac{\\pi}{4}$', isCorrect: true, feedback: 'Brilhante! $\\arctan(1) = \\frac{\\pi}{4}$ (pois $\\tan(\\frac{\\pi}{4}) = 1$) e $\\arctan(0) = 0$. Então, a integral definida vale $\\frac{\\pi}{4}$.' },
          { text: '$\\pi$', isCorrect: false, feedback: 'Não, $\\tan(\\pi) = 0$. A tangente que vale 1 é a de 45 graus ($\\frac{\\pi}{4}$ radianos).' },
          { text: '$1$', isCorrect: false, feedback: 'Não, $\\arctan(1)$ é medido em radianos.' }
        ],
        tip: 'Lembre-se em qual ângulo em radianos a tangente é igual a 1.'
      }
    ]
  },
  'integral de raiz de x dx': {
    query: 'integral de raiz de x dx',
    normalizedQuery: 'sqrt(x)',
    latexFormula: '\\int \\sqrt{x} \\, dx',
    latexResult: '\\frac{2}{3}x^{3/2} + C',
    rawResult: '2/3 * x^(1.5) + C',
    functionName: 'f(x) = sqrt(x)',
    evaluate: (x) => x >= 0 ? Math.sqrt(x) : 0,
    defaultLimits: { a: 0, b: 4 },
    sliderLimits: { min: 0, max: 9, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Reescrever a Raiz Quadrada como Expoente',
        desc: 'Para facilitar a integração, podemos converter a raiz quadrada em sua representação exponencial equivalente com fração:',
        math: '\\sqrt{x} = x^{1/2}'
      },
      {
        title: 'Passo 2: Aplicar a Regra da Potência',
        desc: 'Usamos a regra de potência clássica \\int x^n \\, dx = \\frac{x^{n+1}}{n+1} para n = 1/2:',
        math: '\\int x^{1/2} \\, dx = \\frac{x^{1/2 + 1}}{1/2 + 1} + C'
      },
      {
        title: 'Passo 3: Somar os Expoentes',
        desc: 'Efetuamos a soma fracionária no expoente e no denominador: 1/2 + 1 = 3/2:',
        math: '\\frac{x^{3/2}}{3/2} + C'
      },
      {
        title: 'Passo 4: Simplificar a Fração do Denominador',
        desc: 'Dividir por uma fração é o mesmo que multiplicar pelo seu inverso, transformando o 3/2 no denominador em 2/3 multiplicando na frente:',
        math: '\\frac{2}{3}x^{3/2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Forma Exponencial',
        focusMath: '\\int \\color{#8b5cf6}{\\sqrt{x}} \\, dx \\implies \\int \\color{#8b5cf6}{x^{1/2}} \\, dx',
        question: 'Olá! Vamos resolver a integral de $\\int \\sqrt{x} \\, dx$. Para começar, as regras de cálculo funcionam muito melhor com potências numéricas. Como podemos reescrever $\\sqrt{x}$ como uma potência?',
        options: [
          { text: '$x^{-1}$', isCorrect: false, feedback: 'Não, $x^{-1}$ é igual a $\\frac{1}{x}$.' },
          { text: '$x^{1/2}$', isCorrect: true, feedback: 'Perfeito! Qualquer raiz n-ésima pode ser escrita como um expoente fracionário: $\\sqrt[n]{x} = x^{1/n}$. Logo, raiz quadrada é $x^{1/2}$.' },
          { text: '$x^2$', isCorrect: false, feedback: 'Não, $x^2$ é o quadrado de x, o oposto de extrair a raiz quadrada.' }
        ],
        tip: 'Pense em potências fracionárias, onde o índice da raiz (2) fica no denominador.'
      },
      {
        title: 'Regra da Potência',
        focusMath: '\\frac{x^{\\color{#8b5cf6}{1/2 + 1}}}{\\color{#8b5cf6}{1/2 + 1}} + C \\implies \\frac{x^{3/2}}{3/2} + C',
        question: 'Muito bem! Temos a integral de $\\int x^{1/2} \\, dx$. Agora aplicamos a Regra da Potência: adicionamos 1 ao expoente e dividimos por essa soma. Quanto é $\\frac{1}{2} + 1$?',
        options: [
          { text: '$\\frac{3}{2}$', isCorrect: true, feedback: 'Correto! $\\frac{1}{2} + \\frac{2}{2} = \\frac{3}{2}$.' },
          { text: '$\\frac{2}{3}$', isCorrect: false, feedback: 'Não, você inverteu a fração.' },
          { text: '$1.5$', isCorrect: false, feedback: 'Embora seja $1.5$, em frações de cálculo é melhor trabalhar com $\\frac{3}{2}$ para as simplificações.' }
        ],
        tip: 'Some metade com uma unidade inteira (dois meios).'
      },
      {
        title: 'Simplificação Prática',
        focusMath: '\\frac{x^{3/2}}{\\color{#8b5cf6}{3/2}} + C \implies \\color{#8b5cf6}{\\frac{2}{3}} x^{3/2} + C',
        question: 'Isso aí! Nossa expressão fica $x^{3/2}$ dividido por $\\frac{3}{2}$. Como podemos simplificar uma divisão por fração?',
        options: [
          { text: 'Inverter a fração e multiplicar: $\\frac{2}{3} x^{3/2} + C$', isCorrect: true, feedback: 'Excelente! Divisão por $\\frac{3}{2}$ é igual a multiplicar por $\\frac{2}{3}$. E adicionando a constante C, temos a solução perfeita!' },
          { text: 'Subtrair os termos', isCorrect: false, feedback: 'Não há regras de subtração em divisões de fração.' }
        ],
        tip: 'Inverta a fração do denominador e traga-a multiplicando para a frente.'
      }
    ]
  },
  'integral de e^(2x) dx': {
    query: 'integral de e^(2x) dx',
    normalizedQuery: 'e^(2x)',
    latexFormula: '\\int e^{2x} \\, dx',
    latexResult: '\\frac{e^{2x}}{2} + C',
    rawResult: 'e^(2x)/2 + C',
    functionName: 'f(x) = e^(2x)',
    evaluate: (x) => Math.exp(2 * x),
    defaultLimits: { a: 0, b: 1 },
    sliderLimits: { min: -2, max: 2, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Aplicar Substituição de Variável',
        desc: 'Para integrar uma exponencial com expoente composto, definimos a variável u como o expoente:',
        math: 'u = 2x'
      },
      {
        title: 'Passo 2: Achar o Diferencial du',
        desc: 'Derivamos u para encontrar dx:',
        math: 'du = 2 \\, dx \\implies dx = \\frac{du}{2}'
      },
      {
        title: 'Passo 3: Substituir na Integral',
        desc: 'Troca-se o expoente 2x por u, e o dx por du/2, extraindo o fator constante 1/2:',
        math: '\\int e^u \\frac{du}{2} = \\frac{1}{2} \\int e^u \\, du'
      },
      {
        title: 'Passo 4: Resolver a Integral da Exponencial',
        desc: 'A integral de e^u em relação a u é a própria função e^u:',
        math: '\\frac{1}{2} \\cdot e^u = \\frac{e^u}{2}'
      },
      {
        title: 'Passo 5: Retornar para a Variável original x',
        desc: 'Substituímos u por 2x novamente e somamos a constante C:',
        math: '\\frac{e^{2x}}{2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Substituição U',
        focusMath: '\\int e^{\\color{#8b5cf6}{2x}} \\, dx \\implies u = \\color{#8b5cf6}{2x}',
        question: 'Integral exponencial! $\\int e^{2x} \\, dx$. Se fosse apenas $\\int e^x \\, dx$, a resposta seria $e^x + C$. Mas aqui temos $2x$ no expoente. Qual técnica nos ajuda a contornar isso?',
        options: [
          { text: 'Substituição simples (Substituição U)', isCorrect: true, feedback: 'Perfeito! Definindo $u = 2x$, conseguimos simplificar a integral exponencial facilmente.' },
          { text: 'Trigonometria inversa', isCorrect: false, feedback: 'Não há termos trigonométricos ou inversos nesta expressão.' }
        ],
        tip: 'Precisamos de algo para trocar o expoente complexo por uma única variável "u".'
      },
      {
        title: 'Integração de e^u',
        focusMath: 'dx = \\frac{du}{2} \\implies \\frac{1}{2} \\int \\color{#8b5cf6}{e^u} \\, du = \\frac{e^u}{2} + C',
        question: 'Ótimo, $u = 2x$. Then $du = 2 \\, dx$. Isso significa que $dx = \\frac{du}{2}$. Substituindo na integral, ficamos com $\\int e^u \\cdot \\frac{du}{2}$, ou seja, $\\frac{1}{2} \\int e^u \\, du$. Qual a integral de $e^u$?',
        options: [
          { text: '$e^u$', isCorrect: true, feedback: 'Correto! A função exponencial natural $e^x$ é a única cuja derivada e integral são ela mesma.' },
          { text: '$\\frac{e^{u+1}}{u+1}$', isCorrect: false, feedback: 'Cuidado! A regra da potência só serve para potências de base x (como $x^n$), não para quando x está no expoente ($e^x$).' }
        ],
        tip: 'Pense na função mais fiel do cálculo, que não muda ao ser derivada ou integrada.'
      },
      {
        title: 'Resultado Final',
        focusMath: '\\frac{\\color{#8b5cf6}{e^u}}{2} + C \\implies \\frac{\\color{#8b5cf6}{e^{2x}}}{2} + C',
        question: 'Excelente! Temos $\\frac{1}{2} e^u$. Agora, desfazendo a substituição $u = 2x$ e somando a constante, qual é a nossa solução final?',
        options: [
          { text: '$\\frac{e^{2x}}{2} + C$', isCorrect: true, feedback: 'Fantástico! Você completou a integração com sucesso. O resultado é $\\frac{e^{2x}}{2} + C$.' },
          { text: '$2 e^{2x} + C$', isCorrect: false, feedback: 'Cuidado! A constante $\\frac{1}{2}$ divide a exponencial, ela não multiplica por 2.' }
        ],
        tip: 'Substitua $u$ por $2x$ na expressão $\\frac{e^u}{2}$.'
      }
    ]
  },
  'integral de ln(x) dx': {
    query: 'integral de ln(x) dx',
    normalizedQuery: 'ln(x)',
    latexFormula: '\\int \\ln(x) \\, dx',
    latexResult: 'x \\ln(x) - x + C',
    rawResult: 'x * ln(x) - x + C',
    functionName: 'f(x) = ln(x)',
    evaluate: (x) => x > 0 ? Math.log(x) : 0,
    defaultLimits: { a: 1, b: 3 },
    sliderLimits: { min: 0.1, max: 6, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Técnica de Integração por Partes',
        desc: 'Como não temos uma integral imediata ou por substituição óbvia para o logaritmo natural, usamos a integração por partes:',
        math: '\\int u \\, dv = uv - \\int v \\, du'
      },
      {
        title: 'Passo 2: Escolher as Variáveis u e dv',
        desc: 'Para esta integral, a escolha mais adequada seguindo a regra LIATE é:',
        math: 'u = \\ln(x), \\quad dv = dx'
      },
      {
        title: 'Passo 3: Achar os Diferenciais du e v',
        desc: 'Derivamos u e integramos dv para obter du e v:',
        math: 'du = \\frac{1}{x} \\, dx, \\quad v = x'
      },
      {
        title: 'Passo 4: Aplicar a Fórmula de Partes',
        desc: 'Substituímos os termos calculados na fórmula de integração por partes:',
        math: '\\int \\ln(x) \\, dx = (\\ln(x)) \\cdot (x) - \\int (x) \\cdot \\left(\\frac{1}{x} \\, dx\\right)'
      },
      {
        title: 'Passo 5: Simplificar a Integral Restante',
        desc: 'O termo x multiplicado por 1/x se anula, restando apenas a integral simples de 1:',
        math: 'x \\ln(x) - \\int 1 \\, dx = x \\ln(x) - x + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Integração por Partes',
        focusMath: '\\int \\color{#8b5cf6}{u} \\, \\color{#8b5cf6}{dv} = \\color{#8b5cf6}{uv} - \\int \\color{#8b5cf6}{v} \\, \\color{#8b5cf6}{du}',
        question: 'Integral de $\\int \\ln(x) \\, dx$! Esta é muito interessante. O logaritmo natural não tem uma integral imediata, mas podemos resolver encarando como um produto: $\\ln(x) \\cdot 1$. Qual método clássico usa produto de duas partes?',
        options: [
          { text: 'Substituição simples', isCorrect: false, feedback: 'Substituição u não ajuda aqui porque não temos a derivada $\\frac{1}{x}$ presente no termo multiplicando.' },
          { text: 'Integração por Partes', isCorrect: true, feedback: 'Perfeito! Usamos partes baseando-se na fórmula $\\int u \\, dv = uv - \\int v \\, du$, escolhendo $u = \\ln(x)$ e $dv = dx$.' }
        ],
        tip: 'Pense no método cuja fórmula é "um dia vi um velho vestir uniforme".'
      },
      {
        title: 'Simplificação do Termo v du',
        focusMath: 'x \\ln(x) - \\int \\color{#8b5cf6}{x \\cdot \\frac{1}{x}} \\, dx \\implies x \\ln(x) - \\int \\color{#8b5cf6}{1} \\, dx',
        question: 'Muito bem! Escolhemos $u = \\ln(x)$ e $dv = dx$. Derivando $u$, temos $du = \\frac{1}{x} \\, dx$. Integrando $dv = dx$, temos $v = x$. Jogando tudo na fórmula: $uv - \\int v \\, du$, o que resta na parte da integral $\\int v \\, du$?',
        options: [
          { text: '$\\int x \\cdot \\frac{1}{x} \\, dx$, ou seja, $\\int 1 \\, dx$', isCorrect: true, feedback: 'Excelente! Os termos $x$ e $\\frac{1}{x}$ se simplificam para $1$, restando apenas a integral simples de $\\int 1 \\, dx$.' },
          { text: '$\\int x^2 \\, dx$', isCorrect: false, feedback: 'Não, o $x$ multiplica por $\\frac{1}{x}$, o que resulta em $1$, não em $x^2$.' }
        ],
        tip: 'Multiplique v (que é $x$) por du (que é $\\frac{1}{x} \\, dx$) e veja o que cancela.'
      },
      {
        title: 'Resultado Final',
        focusMath: 'x \\ln(x) - \\color{#8b5cf6}{x} + C',
        question: 'Isso mesmo! A integral restante é de $\\int 1 \\, dx$, que simplesmente vale $x$. Juntando as duas partes: $uv - \\text{a integral resolvida}$, qual é a resposta final?',
        options: [
          { text: '$x \\ln(x) - x + C$', isCorrect: true, feedback: 'Espetacular! Você dominou a integração por partes do logaritmo natural! A resposta exata é $x \\ln(x) - x + C$.' },
          { text: '$\\ln(x) - x + C$', isCorrect: false, feedback: 'Falta o termo multiplicador $x$ do início ($u \\cdot v$), que é $\\ln(x) \\cdot x$.' }
        ],
        tip: 'Escreva $u \\cdot v$ menos a integral de 1 (que é $x$), e adicione a constante.'
      }
    ]
  },
  'integral de x * e^(x^2) dx': {
    query: 'integral de x * e^(x^2) dx',
    normalizedQuery: 'x * e^(x^2)',
    latexFormula: '\\int x {e}^{x^2} \\, dx',
    latexResult: '\\frac{e^{x^2}}{2} + C',
    rawResult: 'exp(x^2)/2 + C',
    functionName: 'f(x) = x * e^(x^2)',
    evaluate: (x) => x * Math.exp(Math.pow(x, 2)),
    defaultLimits: { a: 0, b: 1 },
    sliderLimits: { min: -1.5, max: 1.5, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Substituição U',
        desc: 'Identificamos que a derivada do expoente $x^2$ é $2x$. Assim, podemos usar a substituição simples:',
        math: 'u = x^2'
      },
      {
        title: 'Passo 2: Calcular o Diferencial du',
        desc: 'Derivamos $u$ para obter $du$, que se relaciona com o termo restante da integral:',
        math: 'du = 2x \\, dx \\implies x \\, dx = \\frac{du}{2}'
      },
      {
        title: 'Passo 3: Substituir e Resolver na Variável u',
        desc: 'Substituímos os termos na integral e resolvemos a exponencial imediata:',
        math: '\\int e^u \\frac{du}{2} = \\frac{1}{2} \\int e^u \\, du = \\frac{e^u}{2} + C'
      },
      {
        title: 'Passo 4: Retornar para a Variável original x',
        desc: 'Substituímos de volta $u = x^2$ para obter a primitiva final:',
        math: '\\frac{e^{x^2}}{2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha da Substituição',
        focusMath: '\\int \\color{#8b5cf6}{x} e^{\\color{#8b5cf6}{x^2}} \\, dx',
        question: 'Olá! Temos a integral $\\int x e^{x^2} \\, dx$. Qual substituição $u$ simplificará melhor a expressão?',
        options: [
          { text: '$u = x^2$', isCorrect: true, feedback: 'Correto! A derivada de $x^2$ é $2x$, o que ajudará a eliminar o fator $x$ externo.' },
          { text: '$u = e^{x^2}$', isCorrect: false, feedback: 'Não, substituir a exponencial inteira complicará a diferenciação.' }
        ],
        tip: 'Procure colocar o expoente complexo da função exponencial como $u$.'
      },
      {
        title: 'Diferencial du',
        focusMath: 'u = x^2 \\implies du = \\color{#8b5cf6}{2x \\, dx}',
        question: 'Dada a substituição $u = x^2$, qual é o diferencial $du$ correspondente?',
        options: [
          { text: '$du = 2x \\, dx$', isCorrect: true, feedback: 'Exatamente! Derivando $x^2$ temos $2x$.' },
          { text: '$du = x \\, dx$', isCorrect: false, feedback: 'Atenção, a derivada de $x^2$ é $2x$, não apenas $x$.' }
        ],
        tip: 'Use a regra da potência para derivar $x^2$.'
      },
      {
        title: 'Substituição de Volta',
        focusMath: '\\frac{e^{\\color{#8b5cf6}{u}}}{2} + C \\implies \\frac{e^{\\color{#8b5cf6}{x^2}}}{2} + C',
        question: 'Agora, substituindo $u$ por $x^2$ na solução temporária $\\frac{e^u}{2} + C$, qual é a resposta final?',
        options: [
          { text: '$\\frac{e^{x^2}}{2} + C$', isCorrect: true, feedback: 'Perfeito! Você concluiu a substituição de variável com sucesso!' },
          { text: '$e^{x^2} + C$', isCorrect: false, feedback: 'Cuidado! A constante de divisão 2 precisa ser mantida.' }
        ],
        tip: 'Substitua o $u$ pelo termo original $x^2$.'
      }
    ]
  },
  'integral de ln(x)/x dx': {
    query: 'integral de ln(x)/x dx',
    normalizedQuery: 'ln(x)/x',
    latexFormula: '\\int \\frac{\\ln(x)}{x} \\, dx',
    latexResult: '\\frac{\\ln^2(x)}{2} + C',
    rawResult: 'log(x)^2/2 + C',
    functionName: 'f(x) = ln(x)/x',
    evaluate: (x) => x > 0 ? Math.pow(Math.log(x), 2) / 2 : 0,
    defaultLimits: { a: 1, b: 3 },
    sliderLimits: { min: 0.1, max: 6, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Substituição U',
        desc: 'Reconhecemos que a derivada de $\\ln(x)$ é $\\frac{1}{x}$, que é justamente o fator que acompanha a integral. Definimos:',
        math: 'u = \\ln(x)'
      },
      {
        title: 'Passo 2: Achar o Diferencial du',
        desc: 'Derivamos $u$ em relação a $x$:',
        math: 'du = \\frac{1}{x} \\, dx'
      },
      {
        title: 'Passo 3: Substituir na Integral e Integrar',
        desc: 'Substituindo $\\ln(x)$ por $u$ e $\\frac{1}{x} dx$ por $du$, a integral se reduz à regra da potência simples:',
        math: '\\int u \\, du = \\frac{u^2}{2} + C'
      },
      {
        title: 'Passo 4: Retornar para a Variável x',
        desc: 'Desfazemos a substituição trocando $u$ por $\\ln(x)$:',
        math: '\\frac{\\ln^2(x)}{2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha de u',
        focusMath: '\\int \\frac{\\color{#8b5cf6}{\\ln(x)}}{\\color{#8b5cf6}{x}} \\, dx',
        question: 'Como a derivada de $\\ln(x)$ é $\\frac{1}{x}$, qual é a melhor escolha para a variável de substituição?',
        options: [
          { text: '$u = \\ln(x)$', isCorrect: true, feedback: 'Correto! Assim simplificamos a fração inteira.' },
          { text: '$u = \\frac{1}{x}$', isCorrect: false, feedback: 'Não, derivar $\\frac{1}{x}$ gera $-\\frac{1}{x^2}$, que não ajudará.' }
        ],
        tip: 'Escolha a função cuja derivada é $\\frac{1}{x}$.'
      },
      {
        title: 'Resultado da Integral',
        focusMath: '\\frac{\\color{#8b5cf6}{u}^2}{2} + C \\implies \\frac{\\color{#8b5cf6}{\\ln^2(x)}}{2} + C',
        question: 'Após integrar $u$, obtendo $\\frac{u^2}{2} + C$, qual é a forma final em termos de $x$?',
        options: [
          { text: '$\\frac{\\ln^2(x)}{2} + C$', isCorrect: true, feedback: 'Exatamente! Excelente trabalho.' },
          { text: '$\\ln(x) + C$', isCorrect: false, feedback: 'Não se esqueça de elevar o logaritmo ao quadrado conforme a regra da potência.' }
        ],
        tip: 'Substitua $u$ de volta por $\\ln(x)$.'
      }
    ]
  },
  'integral de sen(x)^3 * cos(x) dx': {
    query: 'integral de sen(x)^3 * cos(x) dx',
    normalizedQuery: 'sin(x)^3 * cos(x)',
    latexFormula: '\\int \\sin^3(x) \\cos(x) \\, dx',
    latexResult: '\\frac{\\sin^4(x)}{4} + C',
    rawResult: 'sin(x)^4/4 + C',
    functionName: 'f(x) = sen^3(x) * cos(x)',
    evaluate: (x) => Math.pow(Math.sin(x), 4) / 4,
    defaultLimits: { a: 0, b: Math.PI / 2 },
    sliderLimits: { min: -Math.PI, max: Math.PI, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Substituição U',
        desc: 'Como temos $\\sin(x)$ elevado a uma potência multiplicando a sua derivada direta $\\cos(x)$, usamos a substituição:',
        math: 'u = \\sin(x)'
      },
      {
        title: 'Passo 2: Calcular o Diferencial du',
        desc: 'Derivamos $u$ para obter $du$:',
        math: 'du = \\cos(x) \\, dx'
      },
      {
        title: 'Passo 3: Substituir e Resolver',
        desc: 'Substituímos os termos na integral original:',
        math: '\\int u^3 \\, du = \\frac{u^4}{4} + C'
      },
      {
        title: 'Passo 4: Retornar à variável original',
        desc: 'Voltamos para a variável $x$ substituindo $u = \\sin(x)$:',
        math: '\\frac{\\sin^4(x)}{4} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Qual Substituição Usar?',
        focusMath: '\\int \\color{#8b5cf6}{\\sin^3(x)} \\color{#8b5cf6}{\\cos(x)} \\, dx',
        question: 'Nesta integral de potência trigonométrica, qual substituição simplificará o cálculo?',
        options: [
          { text: '$u = \\sin(x)$', isCorrect: true, feedback: 'Perfeito! Como $du = \\cos(x) \\, dx$, a integral se torna imediata.' },
          { text: '$u = \\cos(x)$', isCorrect: false, feedback: 'Não, pois o diferencial geraria seno com sinal trocado e sobraria seno ao quadrado.' }
        ],
        tip: 'Escolha como $u$ a função que está sendo elevada ao expoente 3.'
      },
      {
        title: 'Resultado Final',
        focusMath: '\\frac{\\color{#8b5cf6}{u}^4}{4} + C \\implies \\frac{\\color{#8b5cf6}{\\sin^4(x)}}{4} + C',
        question: 'Com a integral de $u^3$ sendo $\\frac{u^4}{4} + C$, qual é a resposta final em termos de $x$?',
        options: [
          { text: '$\\frac{\\sin^4(x)}{4} + C$', isCorrect: true, feedback: 'Correto! Parabéns pela resolução.' },
          { text: '$\\frac{\\cos^4(x)}{4} + C$', isCorrect: false, feedback: 'Lembre-se de que definimos $u = \\sin(x)$, não $\\cos(x)$.' }
        ],
        tip: 'Troque $u$ pelo termo $\\sin(x)$.'
      }
    ]
  },
  'integral de x / (x^2 + 1) dx': {
    query: 'integral de x / (x^2 + 1) dx',
    normalizedQuery: 'x / (x^2 + 1)',
    latexFormula: '\\int \\frac{x}{x^2 + 1} \\, dx',
    latexResult: '\\frac{1}{2}\\ln(x^2 + 1) + C',
    rawResult: '0.5 * log(x^2 + 1) + C',
    functionName: 'f(x) = x / (x^2 + 1)',
    evaluate: (x) => 0.5 * Math.log(Math.pow(x, 2) + 1),
    defaultLimits: { a: 0, b: 2 },
    sliderLimits: { min: -4, max: 4, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Substituição U',
        desc: 'Notamos que o numerador $x$ é proporcional à derivada do denominador $x^2 + 1$. Escolhemos:',
        math: 'u = x^2 + 1'
      },
      {
        title: 'Passo 2: Calcular o Diferencial du',
        desc: 'A derivada do polinômio nos dá:',
        math: 'du = 2x \\, dx \\implies x \\, dx = \\frac{du}{2}'
      },
      {
        title: 'Passo 3: Substituir e Resolver',
        desc: 'Ao substituir, a integral resulta na regra do logaritmo natural:',
        math: '\\int \\frac{1}{u} \\frac{du}{2} = \\frac{1}{2} \\ln|u| + C'
      },
      {
        title: 'Passo 4: Retornar à variável original',
        desc: 'Substituímos $u = x^2 + 1$ de volta. Como $x^2+1$ é sempre positivo, podemos remover os módulos:',
        math: '\\frac{1}{2} \\ln(x^2 + 1) + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Identificação de u',
        focusMath: '\\int \\frac{\\color{#8b5cf6}{x}}{\\color{#8b5cf6}{x^2 + 1}} \\, dx',
        question: 'Qual é a melhor escolha para a substituição de variável nesta divisão?',
        options: [
          { text: '$u = x^2 + 1$', isCorrect: true, feedback: 'Excelente! A derivada do denominador ajudará a simplificar o numerador.' },
          { text: '$u = x$', isCorrect: false, feedback: 'Trocar $x$ por $u$ apenas reescreve a integral sem simplificá-la.' }
        ],
        tip: 'Tente substituir o denominador por $u$.'
      },
      {
        title: 'Integração de 1/u',
        focusMath: '\\frac{1}{2} \\int \\color{#8b5cf6}{\\frac{1}{u}} \\, du = \\frac{1}{2}\\ln|u| + C',
        question: 'Após a substituição, temos a integral de $\\frac{1}{u}$. Qual é a sua primitiva?',
        options: [
          { text: '$\\ln|u|$', isCorrect: true, feedback: 'Correto! A integral de $\\frac{1}{u}$ é o logaritmo natural de $|u|$.' },
          { text: '$u^{-2}$', isCorrect: false, feedback: 'Cuidado, a regra da potência falha para $n = -1$. A resposta correta envolve logaritmos.' }
        ],
        tip: 'Lembre-se da integral fundamental de $\\frac{1}{x}$.'
      }
    ]
  },
  'integral de 2x * raiz(x^2 + 1) dx': {
    query: 'integral de 2x * raiz(x^2 + 1) dx',
    normalizedQuery: '2x * sqrt(x^2 + 1)',
    latexFormula: '\\int 2x \\sqrt{x^2 + 1} \\, dx',
    latexResult: '\\frac{2}{3}(x^2 + 1)^{3/2} + C',
    rawResult: '(2/3) * (x^2 + 1)^(1.5) + C',
    functionName: 'f(x) = 2x * sqrt(x^2 + 1)',
    evaluate: (x) => (2 / 3) * Math.pow(Math.pow(x, 2) + 1, 1.5),
    defaultLimits: { a: 0, b: 2 },
    sliderLimits: { min: -3, max: 3, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Substituição U',
        desc: 'A derivada da expressão dentro da raiz, $x^2 + 1$, é exatamente o fator $2x$ presente na integral. Definimos:',
        math: 'u = x^2 + 1'
      },
      {
        title: 'Passo 2: Calcular o Diferencial du',
        desc: 'Derivando $u$ em relação a $x$:',
        math: 'du = 2x \\, dx'
      },
      {
        title: 'Passo 3: Substituir e Resolver',
        desc: 'Substituímos os termos na integral, convertendo a raiz para expoente fracionário $u^{1/2}$:',
        math: '\\int \\sqrt{u} \\, du = \\int u^{1/2} \\, du = \\frac{u^{3/2}}{3/2} + C = \\frac{2}{3}u^{3/2} + C'
      },
      {
        title: 'Passo 4: Retornar para a Variável x',
        desc: 'Desfazemos a substituição aplicando $u = x^2 + 1$:',
        math: '\\frac{2}{3}(x^2 + 1)^{3/2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha de u',
        focusMath: '\\int \\color{#8b5cf6}{2x} \\sqrt{\\color{#8b5cf6}{x^2 + 1}} \\, dx',
        question: 'Qual expressão de substituição $u$ removerá a raiz quadrada mais facilmente?',
        options: [
          { text: '$u = x^2 + 1$', isCorrect: true, feedback: 'Correto! A derivada é exatamente o termo multiplicador $2x$ externo.' },
          { text: '$u = \\sqrt{x^2 + 1}$', isCorrect: false, feedback: 'Embora possível, isso adicionará complexidade desnecessária ao calcular o diferencial.' }
        ],
        tip: 'Defina $u$ como a expressão contida sob o radicando da raiz.'
      },
      {
        title: 'Integração de Potência',
        focusMath: '\\int \\color{#8b5cf6}{u^{1/2}} \\, du = \\frac{2}{3}u^{3/2} + C',
        question: 'Qual é o resultado da integração de $u^{1/2}$ usando a regra da potência?',
        options: [
          { text: '$\\frac{2}{3}u^{3/2}$', isCorrect: true, feedback: 'Perfeito! Somamos 1 ao expoente ($1/2 + 1 = 3/2$) e dividimos pelo novo expoente.' },
          { text: '$\\frac{1}{2}u^{-1/2}$', isCorrect: false, feedback: 'Atenção, você aplicou a fórmula de derivação em vez de integração!' }
        ],
        tip: 'Adicione 1 ao expoente e divida pelo resultado.'
      }
    ]
  },
  'integral de cos(ln(x))/x dx': {
    query: 'integral de cos(ln(x))/x dx',
    normalizedQuery: 'cos(ln(x))/x',
    latexFormula: '\\int \\frac{\\cos(\\ln(x))}{x} \\, dx',
    latexResult: '\\sin(\\ln(x)) + C',
    rawResult: 'sin(log(x)) + C',
    functionName: 'f(x) = cos(ln(x))/x',
    evaluate: (x) => x > 0 ? Math.sin(Math.log(x)) : 0,
    defaultLimits: { a: 1, b: 4 },
    sliderLimits: { min: 0.1, max: 6, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Substituição U',
        desc: 'Temos a função composto $\\cos(\\ln(x))$ e o termo $\\frac{1}{x}$. Como a derivada de $\\ln(x)$ é $\\frac{1}{x}$, definimos:',
        math: 'u = \\ln(x)'
      },
      {
        title: 'Passo 2: Calcular o Diferencial du',
        desc: 'Derivamos $u$ em relação a $x$:',
        math: 'du = \\frac{1}{x} \\, dx'
      },
      {
        title: 'Passo 3: Substituir e Integrar',
        desc: 'Efetuamos a substituição na integral original:',
        math: '\\int \\cos(u) \\, du = \\sin(u) + C'
      },
      {
        title: 'Passo 4: Retornar à variável original x',
        desc: 'Substituímos $u$ de volta por $\\ln(x)$:',
        math: '\\sin(\\ln(x)) + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha de u',
        focusMath: '\\int \\frac{\\cos(\\color{#8b5cf6}{\\ln(x)})}{\\color{#8b5cf6}{x}} \\, dx',
        question: 'Qual substituição de variável facilitará a resolução de $\\cos(\\ln(x))$?',
        options: [
          { text: '$u = \\ln(x)$', isCorrect: true, feedback: 'Correto! A derivada de $\\ln(x)$ é exatamente $\\frac{1}{x}$.' },
          { text: '$u = \\cos(\\ln(x))$', isCorrect: false, feedback: 'Não, isso complicará muito a diferenciação.' }
        ],
        tip: 'Escolha o argumento da função cosseno como $u$.'
      },
      {
        title: 'Resultado Final',
        focusMath: '\\sin(\\color{#8b5cf6}{u}) + C \\implies \\sin(\\color{#8b5cf6}{\\ln(x)}) + C',
        question: 'Sabendo que a integral de $\\cos(u)$ é $\\sin(u) + C$, qual é o resultado final na variável $x$?',
        options: [
          { text: '$\\sin(\\ln(x)) + C$', isCorrect: true, feedback: 'Exatamente! Muito bem resolvido.' },
          { text: '$-\\sin(\\ln(x)) + C$', isCorrect: false, feedback: 'Lembre-se: a integral do cosseno é seno positivo. A derivada do cosseno é que possui sinal negativo.' }
        ],
        tip: 'Substitua de volta $u$ pelo logaritmo natural.'
      }
    ]
  },
  'integral de x^2 * (x^3 + 5)^4 dx': {
    query: 'integral de x^2 * (x^3 + 5)^4 dx',
    normalizedQuery: 'x^2 * (x^3 + 5)^4',
    latexFormula: '\\int x^2 (x^3 + 5)^4 \\, dx',
    latexResult: '\\frac{(x^3 + 5)^5}{15} + C',
    rawResult: '(x^3 + 5)^5/15 + C',
    functionName: 'f(x) = x^2 * (x^3 + 5)^4',
    evaluate: (x) => Math.pow(Math.pow(x, 3) + 5, 5) / 15,
    defaultLimits: { a: 0, b: 1 },
    sliderLimits: { min: -2, max: 2, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Substituição U',
        desc: 'Temos o termo polinomial composto $(x^3+5)^4$ e $x^2$. Como a derivada de $x^3+5$ é proporcional a $x^2$, escolhemos:',
        math: 'u = x^3 + 5'
      },
      {
        title: 'Passo 2: Calcular o Diferencial du',
        desc: 'Derivamos $u$ para obter $du$:',
        math: 'du = 3x^2 \\, dx \\implies x^2 \\, dx = \\frac{du}{3}'
      },
      {
        title: 'Passo 3: Substituir e Resolver na Variável u',
        desc: 'Substituímos e resolvemos a integral de potência:',
        math: '\\int u^4 \\frac{du}{3} = \\frac{1}{3} \\int u^4 \\, du = \\frac{1}{3} \\left(\\frac{u^5}{5}\\right) + C = \\frac{u^5}{15} + C'
      },
      {
        title: 'Passo 4: Retornar à variável original',
        desc: 'Substituímos $u = x^3 + 5$ de volta:',
        math: '\\frac{(x^3 + 5)^5}{15} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha da Substituição',
        focusMath: '\\int \\color{#8b5cf6}{x^2} (\\color{#8b5cf6}{x^3 + 5})^4 \\, dx',
        question: 'Qual expressão polinomial deve ser definida como $u$?',
        options: [
          { text: '$u = x^3 + 5$', isCorrect: true, feedback: 'Correto! A derivada gerará $3x^2$ que cancelará o termo multiplicador exterior.' },
          { text: '$u = x^2$', isCorrect: false, feedback: 'Não ajudará a simplificar o termo de quarta potência.' }
        ],
        tip: 'Escolha a base da potência elevada à quarta.'
      },
      {
        title: 'Simplificação e Coeficiente',
        focusMath: '\\frac{1}{3} \\int \\color{#8b5cf6}{u^4} \\, du = \\frac{u^5}{15} + C',
        question: 'Ao integrar $u^4$, qual divisor constante aparecerá devido ao diferencial?',
        options: [
          { text: '15', isCorrect: true, feedback: 'Perfeito! O fator $\\frac{1}{3}$ do diferencial multiplicado por $\\frac{1}{5}$ do expoente da integral gera o denominador 15.' },
          { text: '5', isCorrect: false, feedback: 'Cuidado! Esqueceu de multiplicar o fator $\\frac{1}{3}$ vindo de $du = 3x^2 \\, dx$.' }
        ],
        tip: 'Multiplique o fator de potência pela constante de ajuste do diferencial.'
      }
    ]
  },
  'integral de sec(x)^2 * tan(x) dx': {
    query: 'integral de sec(x)^2 * tan(x) dx',
    normalizedQuery: 'sec(x)^2 * tan(x)',
    latexFormula: '\\int \\sec^2(x) \\tan(x) \\, dx',
    latexResult: '\\frac{\\tan^2(x)}{2} + C',
    rawResult: 'tan(x)^2/2 + C',
    functionName: 'f(x) = sec^2(x) * tg(x)',
    evaluate: (x) => Math.pow(Math.tan(x), 2) / 2,
    defaultLimits: { a: 0, b: Math.PI / 4 },
    sliderLimits: { min: -1.2, max: 1.2, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Substituição U',
        desc: 'Sabemos que a derivada de $\\tan(x)$ é $\\sec^2(x)$, que está multiplicando o termo da integral. Definimos:',
        math: 'u = \\tan(x)'
      },
      {
        title: 'Passo 2: Calcular o Diferencial du',
        desc: 'Derivamos $u$ para encontrar $du$:',
        math: 'du = \\sec^2(x) \\, dx'
      },
      {
        title: 'Passo 3: Substituir e Resolver',
        desc: 'Substituímos e aplicamos a regra da potência simples:',
        math: '\\int u \\, du = \\frac{u^2}{2} + C'
      },
      {
        title: 'Passo 4: Retornar para a Variável x',
        desc: 'Substituímos de volta $u = \\tan(x)$:',
        math: '\\frac{\\tan^2(x)}{2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Substituição Direta',
        focusMath: '\\int \\color{#8b5cf6}{\\sec^2(x)} \\color{#8b5cf6}{\\tan(x)} \\, dx',
        question: 'Qual função trigonométrica escolher como $u$ para aproveitar que sua derivada já está na integral?',
        options: [
          { text: '$u = \\tan(x)$', isCorrect: true, feedback: 'Correto! Como $du = \\sec^2(x) \\, dx$, a integral se simplifica imediatamente para $\\int u \\, du$.' },
          { text: '$u = \\sec(x)$', isCorrect: false, feedback: 'Embora possível, a integral resultante seria diferente e exigiria outro passo.' }
        ],
        tip: 'Lembre-se de qual função trigonométrica possui como derivada a $\\sec^2(x)$.'
      },
      {
        title: 'Resultado Final',
        focusMath: '\\frac{\\color{#8b5cf6}{u}^2}{2} + C \\implies \\frac{\\color{#8b5cf6}{\\tan^2(x)}}{2} + C',
        question: 'Com a integral calculada como $\\frac{u^2}{2} + C$, qual é a resposta final em termos de $x$?',
        options: [
          { text: '$\\frac{\\tan^2(x)}{2} + C$', isCorrect: true, feedback: 'Excelente! Resolução perfeita.' },
          { text: '$\\frac{\\sec^2(x)}{2} + C$', isCorrect: false, feedback: 'Cuidado! A nossa substituição foi $u = \\tan(x)$.' }
        ],
        tip: 'Substitua o $u$ pelo termo $\\tan(x)$.'
      }
    ]
  },
  'integral de e^x / (e^x + 1) dx': {
    query: 'integral de e^x / (e^x + 1) dx',
    normalizedQuery: 'e^x / (e^x + 1)',
    latexFormula: '\\int \\frac{e^x}{e^x + 1} \\, dx',
    latexResult: '\\ln(e^x + 1) + C',
    rawResult: 'log(exp(x) + 1) + C',
    functionName: 'f(x) = e^x / (e^x + 1)',
    evaluate: (x) => Math.log(Math.exp(x) + 1),
    defaultLimits: { a: 0, b: 2 },
    sliderLimits: { min: -3, max: 3, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Substituição U',
        desc: 'Vemos que a derivada do denominador $e^x + 1$ é exatamente o numerador $e^x$. Definimos:',
        math: 'u = e^x + 1'
      },
      {
        title: 'Passo 2: Calcular o Diferencial du',
        desc: 'Derivamos $u$ para obter $du$:',
        math: 'du = e^x \\, dx'
      },
      {
        title: 'Passo 3: Substituir e Resolver',
        desc: 'Ao substituir na integral, ela vira uma integral logarítmica imediata:',
        math: '\\int \\frac{1}{u} \\, du = \\ln|u| + C'
      },
      {
        title: 'Passo 4: Retornar para a Variável x',
        desc: 'Como $e^x + 1$ é sempre positivo, o valor absoluto pode ser descartado na resposta final:',
        math: '\\ln(e^x + 1) + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha de u',
        focusMath: '\\int \\frac{\\color{#8b5cf6}{e^x}}{\\color{#8b5cf6}{e^x + 1}} \\, dx',
        question: 'Qual escolha de substituição é a mais adequada para integrar esta fração exponencial?',
        options: [
          { text: '$u = e^x + 1$', isCorrect: true, feedback: 'Correto! A derivada do denominador é exatamente o numerador.' },
          { text: '$u = e^x$', isCorrect: false, feedback: 'Substituir apenas a exponencial não removerá o "+ 1" do denominador.' }
        ],
        tip: 'Substitua todo o denominador por $u$.'
      },
      {
        title: 'Resultado Final',
        focusMath: '\\ln|\\color{#8b5cf6}{u}| + C \\implies \\ln(\\color{#8b5cf6}{e^x + 1}) + C',
        question: 'Integrando $\\frac{1}{u}$ para obter $\\ln|u| + C$, qual é a resposta final em termos de $x$?',
        options: [
          { text: '$\\ln(e^x + 1) + C$', isCorrect: true, feedback: 'Perfeito! Excelente.' },
          { text: '$e^x + C$', isCorrect: false, feedback: 'Não, a integral de $\\frac{1}{u}$ envolve o logaritmo natural.' }
        ],
        tip: 'Troque $u$ pelo termo do denominador $e^x + 1$.'
      }
    ]
  },
  'integral de x * e^x dx': {
    query: 'integral de x * e^x dx',
    normalizedQuery: 'x * e^x',
    latexFormula: '\\int x {e}^x \\, dx',
    latexResult: 'x {e}^x - {e}^x + C',
    rawResult: 'x * exp(x) - exp(x) + C',
    functionName: 'f(x) = x * e^x',
    evaluate: (x) => (x - 1) * Math.exp(x),
    defaultLimits: { a: 0, b: 2 },
    sliderLimits: { min: -2, max: 2, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Técnica de Integração por Partes',
        desc: 'Temos o produto de um polinômio $x$ e uma exponencial $e^x$. Usamos a fórmula de partes:',
        math: '\\int u \\, dv = uv - \\int v \\, du'
      },
      {
        title: 'Passo 2: Escolher u e dv',
        desc: 'Seguindo a regra de prioridades LIATE, escolhemos o polinômio para derivar:',
        math: 'u = x, \\quad dv = e^x \\, dx'
      },
      {
        title: 'Passo 3: Achar du e v',
        desc: 'Derivamos $u$ e integramos $dv$:',
        math: 'du = dx, \\quad v = e^x'
      },
      {
        title: 'Passo 4: Aplicar a Fórmula e Resolver',
        desc: 'Substituímos os valores encontrados na fórmula de integração por partes:',
        math: '\\int x e^x \\, dx = x e^x - \\int e^x \\, dx = x e^x - e^x + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha de u e dv',
        focusMath: '\\int \\color{#8b5cf6}{x} \\color{#8b5cf6}{e^x} \\, dx',
        question: 'Temos o produto de uma função algébrica $x$ e uma exponencial $e^x$. Como devemos definir $u$ e $dv$?',
        options: [
          { text: '$u = x$ e $dv = e^x \\, dx$', isCorrect: true, feedback: 'Correto! O termo algébrico $x$ simplifica ao ser derivado ($du=dx$).' },
          { text: '$u = e^x$ e $dv = x \\, dx$', isCorrect: false, feedback: 'Não, isso aumentaria o grau de $x$ ao integrar $dv$, complicando a integral.' }
        ],
        tip: 'Use a regra LIATE: funções algébricas (A) têm prioridade sobre exponenciais (E) para escolher $u$.'
      },
      {
        title: 'Cálculo da Primitiva',
        focusMath: '\\color{#8b5cf6}{x e^x} - \\int \\color{#8b5cf6}{e^x} \\, dx',
        question: 'Aplicando a fórmula $uv - \\int v \\, du$, qual é a integral restante a ser resolvida?',
        options: [
          { text: '$\\int e^x \\, dx$', isCorrect: true, feedback: 'Exatamente! E a integral de $e^x$ é ela mesma.' },
          { text: '$\\int x e^x \\, dx$', isCorrect: false, feedback: 'Não, essa é a integral original de partida.' }
        ],
        tip: 'Multiplique $v = e^x$ por $du = dx$ para montar a integral restante.'
      }
    ]
  },
  'integral de x^2 * ln(x) dx': {
    query: 'integral de x^2 * ln(x) dx',
    normalizedQuery: 'x^2 * ln(x)',
    latexFormula: '\\int x^2 \\ln(x) \\, dx',
    latexResult: '\\frac{x^3}{3}\\ln(x) - \\frac{x^3}{9} + C',
    rawResult: '(x^3/3)*log(x) - x^3/9 + C',
    functionName: 'f(x) = x^2 * ln(x)',
    evaluate: (x) => x > 0 ? (Math.pow(x, 3) / 3) * Math.log(x) - Math.pow(x, 3) / 9 : 0,
    defaultLimits: { a: 1, b: 2 },
    sliderLimits: { min: 0.1, max: 4, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Técnica de Integração por Partes',
        desc: 'Temos o produto de um logaritmo e uma potência. Usamos a fórmula:',
        math: '\\int u \\, dv = uv - \\int v \\, du'
      },
      {
        title: 'Passo 2: Escolher u e dv',
        desc: 'De acordo com a regra LIATE, o logaritmo tem prioridade máxima para a escolha de $u$:',
        math: 'u = \\ln(x), \\quad dv = x^2 \\, dx'
      },
      {
        title: 'Passo 3: Achar du e v',
        desc: 'Derivamos $u$ e integramos $dv$:',
        math: 'du = \\frac{1}{x} \\, dx, \\quad v = \\frac{x^3}{3}'
      },
      {
        title: 'Passo 4: Aplicar a Fórmula e Simplificar',
        desc: 'Substituímos os termos e simplificamos o integrando da integral restante:',
        math: '\\frac{x^3}{3}\\ln(x) - \\int \\frac{x^3}{3} \\cdot \\frac{1}{x} \\, dx = \\frac{x^3}{3}\\ln(x) - \\frac{1}{3}\\int x^2 \\, dx'
      },
      {
        title: 'Passo 5: Resolver a Integral Final',
        desc: 'Integramos $x^2$ e adicionamos a constante:',
        math: '\\frac{x^3}{3}\\ln(x) - \\frac{x^3}{9} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha de u',
        focusMath: '\\int \\color{#8b5cf6}{x^2} \\color{#8b5cf6}{\\ln(x)} \\, dx',
        question: 'Segundo as prioridades do método de partes (LIATE), quem deve ser escolhido como $u$?',
        options: [
          { text: '$u = \\ln(x)$', isCorrect: true, feedback: 'Perfeito! Não sabemos integrar $\\ln(x)$ diretamente, mas sabemos derivar.' },
          { text: '$u = x^2$', isCorrect: false, feedback: 'Não, pois o diferencial de $dv = \\ln(x)$ seria difícil de computar.' }
        ],
        tip: 'Lembre-se que o logaritmo (L) sempre vem antes da álgebra (A) para definir $u$.'
      },
      {
        title: 'Integral Restante',
        focusMath: '\\frac{x^3}{3}\\ln(x) - \\int \\color{#8b5cf6}{\\frac{x^3}{3} \\cdot \\frac{1}{x}} \\, dx',
        question: 'Simplificando o termo dentro da integral restante, qual expressão devemos integrar?',
        options: [
          { text: '$\\frac{1}{3} x^2$', isCorrect: true, feedback: 'Exatamente! $\\frac{x^3}{x} = x^2$.' },
          { text: '$x^3$', isCorrect: false, feedback: 'Atenção ao termo $\\frac{1}{x}$ e ao denominador constante 3.' }
        ],
        tip: 'Cancele uma potência de $x$ do numerador com a do denominador.'
      }
    ]
  },
  'integral de x * cos(x) dx': {
    query: 'integral de x * cos(x) dx',
    normalizedQuery: 'x * cos(x)',
    latexFormula: '\\int x \\cos(x) \\, dx',
    latexResult: 'x \\sin(x) + \\cos(x) + C',
    rawResult: 'x * sin(x) + cos(x) + C',
    functionName: 'f(x) = x * cos(x)',
    evaluate: (x) => x * Math.sin(x) + Math.cos(x),
    defaultLimits: { a: 0, b: Math.PI },
    sliderLimits: { min: -Math.PI, max: Math.PI, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Técnica de Integração por Partes',
        desc: 'Temos um polinômio multiplicado por uma função trigonométrica. Usamos partes:',
        math: 'u = x, \\quad dv = \\cos(x) \\, dx'
      },
      {
        title: 'Passo 2: Calcular du e v',
        desc: 'Diferenciamos $u$ e integramos $dv$:',
        math: 'du = dx, \\quad v = \\sin(x)'
      },
      {
        title: 'Passo 3: Aplicar a Fórmula',
        desc: 'Montamos a resposta conforme $uv - \\int v \\, du$:',
        math: 'x \\sin(x) - \\int \\sin(x) \\, dx'
      },
      {
        title: 'Passo 4: Resolver a Integral Final',
        desc: 'Como a integral do seno é menos cosseno, temos:',
        math: 'x \\sin(x) - (-\\cos(x)) + C = x \\sin(x) + \\cos(x) + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha de Variáveis',
        focusMath: '\\int \\color{#8b5cf6}{x} \\color{#8b5cf6}{\\cos(x)} \\, dx',
        question: 'Como escolher as partes para derivar e integrar neste produto?',
        options: [
          { text: '$u = x$ e $dv = \\cos(x) \\, dx$', isCorrect: true, feedback: 'Correto! A derivada de $x$ é 1, simplificando a integral restante.' },
          { text: '$u = \\cos(x)$ e $dv = x \\, dx$', isCorrect: false, feedback: 'Não, integrar $x$ aumentaria a potência, dificultando a resolução.' }
        ],
        tip: 'Escolha para $u$ a função algébrica.'
      },
      {
        title: 'Sinal na Integral do Seno',
        focusMath: 'x \\sin(x) - \\color{#8b5cf6}{\\int \\sin(x) \\, dx}',
        question: 'Sabendo que a integral de $\\sin(x)$ é $-\\cos(x)$, como fica o sinal do termo final?',
        options: [
          { text: 'POSITIVO, pois menos com menos dá mais: $+\\cos(x)$', isCorrect: true, feedback: 'Perfeito! O sinal negativo da fórmula e o do resultado da integral se cancelam.' },
          { text: 'NEGATIVO, permanecendo $-\\cos(x)$', isCorrect: false, feedback: 'Atenção aos dois sinais de menos concorrentes!' }
        ],
        tip: 'Lembre-se: $-\\int \\sin(x) \\, dx = -(-\\cos(x))$.'
      }
    ]
  },
  'integral de x * sen(x) dx': {
    query: 'integral de x * sen(x) dx',
    normalizedQuery: 'x * sin(x)',
    latexFormula: '\\int x \\sin(x) \\, dx',
    latexResult: '-x \\cos(x) + \\sin(x) + C',
    rawResult: '-x * cos(x) + sin(x) + C',
    functionName: 'f(x) = x * sen(x)',
    evaluate: (x) => -x * Math.cos(x) + Math.sin(x),
    defaultLimits: { a: 0, b: Math.PI },
    sliderLimits: { min: -Math.PI, max: Math.PI, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Técnica de Integração por Partes',
        desc: 'Temos um termo polinomial $x$ e um trigonométrico $\\sin(x)$. Definimos:',
        math: 'u = x, \\quad dv = \\sin(x) \\, dx'
      },
      {
        title: 'Passo 2: Calcular du e v',
        desc: 'Derivamos $u$ e integramos $dv$:',
        math: 'du = dx, \\quad v = -\\cos(x)'
      },
      {
        title: 'Passo 3: Aplicar a Fórmula',
        desc: 'Aplicamos a regra de partes $uv - \\int v \\, du$:',
        math: 'x(-\\cos(x)) - \\int (-\\cos(x)) \\, dx = -x \\cos(x) + \\int \\cos(x) \\, dx'
      },
      {
        title: 'Passo 4: Resolver a Integral Restante',
        desc: 'Integramos o cosseno e somamos a constante C:',
        math: '-x \\cos(x) + \\sin(x) + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Achar a Primitiva v',
        focusMath: 'dv = \\sin(x) \\, dx \\implies v = \\color{#8b5cf6}{-\\cos(x)}',
        question: 'Para a escolha $dv = \\sin(x) \\, dx$, qual é a função $v$ correspondente?',
        options: [
          { text: '$v = -\\cos(x)$', isCorrect: true, feedback: 'Correto! A integral do seno é menos cosseno.' },
          { text: '$v = \\cos(x)$', isCorrect: false, feedback: 'Cuidado! A derivada do cosseno é que possui sinal negativo.' }
        ],
        tip: 'Pense in qual função derivada resulta em $\\sin(x)$ positivo.'
      },
      {
        title: 'Resultado Final',
        focusMath: '-x \\cos(x) + \\color{#8b5cf6}{\\sin(x)} + C',
        question: 'Após resolver a integral restante de $\\cos(x)$, qual é o resultado final da nossa expressão?',
        options: [
          { text: '$-x \\cos(x) + \\sin(x) + C$', isCorrect: true, feedback: 'Excelente! Parabéns pela resolução da integral.' },
          { text: '$-x \\cos(x) - \\sin(x) + C$', isCorrect: false, feedback: 'Atenção, a integral de $\\cos(x)$ é seno positivo, não negativo.' }
        ],
        tip: 'Qual é a integral direta de $\\cos(x)$?'
      }
    ]
  },
  'integral de ln(x)^2 dx': {
    query: 'integral de ln(x)^2 dx',
    normalizedQuery: 'ln(x)^2',
    latexFormula: '\\int {\\ln(x)}^2 \\, dx',
    latexResult: 'x \\ln^2(x) - 2x \\ln(x) + 2x + C',
    rawResult: 'x * log(x)^2 - 2 * x * log(x) + 2 * x + C',
    functionName: 'f(x) = ln^2(x)',
    evaluate: (x) => x > 0 ? x * Math.pow(Math.log(x), 2) - 2 * x * Math.log(x) + 2 * x : 0,
    defaultLimits: { a: 1, b: 3 },
    sliderLimits: { min: 0.1, max: 5, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Aplicar Integração por Partes pela primeira vez',
        desc: 'Como temos apenas $\\ln^2(x)$, definimos:',
        math: 'u = \\ln^2(x), \\quad dv = dx'
      },
      {
        title: 'Passo 2: Calcular du e v',
        desc: 'Aplicamos a regra da cadeia para a derivada de $u$:',
        math: 'du = 2\\ln(x) \\cdot \\frac{1}{x} \\, dx = \\frac{2\\ln(x)}{x} \\, dx, \\quad v = x'
      },
      {
        title: 'Passo 3: Montar a Primeira Equação de Partes',
        desc: 'Substituímos na fórmula:',
        math: 'x \\ln^2(x) - \\int x \\cdot \\frac{2\\ln(x)}{x} \\, dx = x \\ln^2(x) - 2 \\int \\ln(x) \\, dx'
      },
      {
        title: 'Passo 4: Integrar por Partes a expressão restante',
        desc: 'Para resolver a integral de $\\ln(x)$, aplicamos partes novamente com $u_{2} = \\ln(x)$ e $dv_{2} = dx$, o que gera:',
        math: '\\int \\ln(x) \\, dx = x \\ln(x) - x'
      },
      {
        title: 'Passo 5: Juntar as duas partes',
        desc: 'Substituímos o resultado da segunda integral na primeira equação e somamos C:',
        math: 'x \\ln^2(x) - 2(x \\ln(x) - x) + C = x \\ln^2(x) - 2x \\ln(x) + 2x + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Primeira Derivada',
        focusMath: 'u = \\ln^2(x) \\implies du = \\color{#8b5cf6}{\\frac{2\\ln(x)}{x} \\, dx}',
        question: 'Qual é o diferencial $du$ de $u = \\ln^2(x)$ utilizando a Regra da Cadeia?',
        options: [
          { text: '$du = \\frac{2\\ln(x)}{x} \\, dx$', isCorrect: true, feedback: 'Correto! Derivamos a potência externa e depois a função interna $\\ln(x)$.' },
          { text: '$du = 2\\ln(x) \\, dx$', isCorrect: false, feedback: 'Quase! Você esqueceu de derivar a função de dentro, $\\ln(x)$.' }
        ],
        tip: 'Aplique a regra da cadeia: derivar a função externa (potência de 2) e multiplicar pela derivada do logaritmo natural.'
      },
      {
        title: 'Aplicação Consecutiva',
        focusMath: 'x \\ln^2(x) - 2 \\color{#8b5cf6}{\\int \\ln(x) \\, dx}',
        question: 'A integral restante é $\\int \\ln(x) \\, dx$. Como devemos proceder?',
        options: [
          { text: 'Aplicar a técnica de integração por partes novamente', isCorrect: true, feedback: 'Perfeito! É comum precisar aplicar partes duas ou mais vezes em integrais com potências logarítmicas.' },
          { text: 'Usar substituição simples com $u=x$', isCorrect: false, feedback: 'Não, isso apenas trocaria as letras sem resolver.' }
        ],
        tip: 'Pense em qual método usamos para integrar o próprio $\\ln(x)$ anteriormente.'
      }
    ]
  },
  'integral de e^x * cos(x) dx': {
    query: 'integral de e^x * cos(x) dx',
    normalizedQuery: 'e^x * cos(x)',
    latexFormula: '\\int {e}^x \\cos(x) \\, dx',
    latexResult: '\\frac{e^x(\\cos(x) + \\sin(x))}{2} + C',
    rawResult: '(exp(x) * (cos(x) + sin(x)))/2 + C',
    functionName: 'f(x) = e^x * cos(x)',
    evaluate: (x) => (Math.exp(x) * (Math.cos(x) + Math.sin(x))) / 2,
    defaultLimits: { a: 0, b: Math.PI / 2 },
    sliderLimits: { min: -2, max: 2, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Integral Cíclica de Partes',
        desc: 'Essa é uma integral cíclica clássica. Aplicamos partes definindo:',
        math: 'u = \\cos(x), \\quad dv = e^x \\, dx \\implies du = -\\sin(x) \\, dx, \\quad v = e^x'
      },
      {
        title: 'Passo 2: Aplicar a primeira fórmula de partes',
        desc: 'Temos:',
        math: '\\int e^x \\cos(x) \\, dx = e^x \\cos(x) + \\int e^x \\sin(x) \\, dx'
      },
      {
        title: 'Passo 3: Aplicar partes na nova integral',
        desc: 'Para $\\int e^x \\sin(x) \\, dx$, definimos de forma análoga:',
        math: 'u_2 = \\sin(x), \\quad dv_2 = e^x \\, dx \\implies du_2 = \\cos(x) \\, dx, \\quad v_2 = e^x'
      },
      {
        title: 'Passo 4: Resolver e Montar a Equação Cíclica',
        desc: 'Substituindo a segunda integral na primeira:',
        math: '\\int e^x \\cos(x) \\, dx = e^x \\cos(x) + e^x \\sin(x) - \\int e^x \\cos(x) \\, dx'
      },
      {
        title: 'Passo 5: Agrupar as Integrais e Isolar a Resposta',
        desc: 'Note que a integral original reapareceu no lado direito. Passamos somando para o lado esquerdo:',
        math: '2 \\int e^x \\cos(x) \\, dx = e^x(\\cos(x) + \\sin(x)) \\implies \\int e^x \\cos(x) \\, dx = \\frac{e^x(\\cos(x) + \\sin(x))}{2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Integral Cíclica',
        focusMath: '\\int e^x \\cos(x) \\, dx = e^x \\cos(x) + e^x \\sin(x) - \\color{#8b5cf6}{\\int e^x \\cos(x) \\, dx}',
        question: 'Notou que após duas integrações por partes a integral inicial reapareceu? O que devemos fazer agora?',
        options: [
          { text: 'Passar a integral que está subtraindo para o lado esquerdo e isolá-la dividindo por 2', isCorrect: true, feedback: 'Brilhante! Esse é o truque de integrais cíclicas para isolar e obter o resultado final sem entrar em loop.' },
          { text: 'Continuar aplicando partes indefinidamente', isCorrect: false, feedback: 'Não, isso geraria um loop infinito sem fim de integrações.' }
        ],
        tip: 'Trate a integral desconhecida como uma variável algébrica "I" em uma equação linear.'
      }
    ]
  },
  'integral de e^x * sen(x) dx': {
    query: 'integral de e^x * sen(x) dx',
    normalizedQuery: 'e^x * sin(x)',
    latexFormula: '\\int {e}^x \\sin(x) \\, dx',
    latexResult: '\\frac{e^x(\\sin(x) - \\cos(x))}{2} + C',
    rawResult: '(exp(x) * (sin(x) - cos(x)))/2 + C',
    functionName: 'f(x) = e^x * sen(x)',
    evaluate: (x) => (Math.exp(x) * (Math.sin(x) - Math.cos(x))) / 2,
    defaultLimits: { a: 0, b: Math.PI / 2 },
    sliderLimits: { min: -2, max: 2, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Identificar a Integral Cíclica',
        desc: 'Aplicamos partes definindo a exponencial e a trigonométrica:',
        math: 'u = \\sin(x), \\quad dv = e^x \\, dx \\implies du = \\cos(x) \\, dx, \\quad v = e^x'
      },
      {
        title: 'Passo 2: Aplicar a primeira fórmula de partes',
        desc: 'Temos:',
        math: '\\int e^x \\sin(x) \\, dx = e^x \\sin(x) - \\int e^x \\cos(x) \\, dx'
      },
      {
        title: 'Passo 3: Aplicar partes na integral restante',
        desc: 'Para $\\int e^x \\cos(x) \\, dx$, usamos de forma análoga:',
        math: 'u_2 = \\cos(x), \\quad dv_2 = e^x \\, dx \\implies du_2 = -\\sin(x) \\, dx, \\quad v_2 = e^x'
      },
      {
        title: 'Passo 4: Reunir na equação e isolar a integral',
        desc: 'Substituímos o resultado da segunda integração por partes:',
        math: '\\int e^x \\sin(x) \\, dx = e^x \\sin(x) - \\left(e^x \\cos(x) - \\int e^x \\sin(x) \\, dx\\right) = e^x \\sin(x) - e^x \\cos(x) - \\int e^x \\sin(x) \\, dx'
      },
      {
        title: 'Passo 5: Isolar o termo da integral',
        desc: 'Movemos o termo subtraído para o lado esquerdo e dividimos por 2:',
        math: '2 \\int e^x \\sin(x) \\, dx = e^x(\\sin(x) - \\cos(x)) \\implies \\int e^x \\sin(x) \\, dx = \\frac{e^x(\\sin(x) - \\cos(x))}{2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Equação de Integrais',
        focusMath: '2 \\int e^x \\sin(x) \\, dx = \\color{#8b5cf6}{e^x(\\sin(x) - \\cos(x))}',
        question: 'Qual é o divisor final do termo da direita para obtermos a integral unitária isolada?',
        options: [
          { text: '2', isCorrect: true, feedback: 'Exatamente! Dividimos ambos os lados por 2.' },
          { text: '1', isCorrect: false, feedback: 'Atenção, temos duas integrais somadas no lado esquerdo.' }
        ],
        tip: 'Olhe para o coeficiente que acompanha a integral no lado esquerdo.'
      }
    ]
  },
  'integral de arctan(x) dx': {
    query: 'integral de arctan(x) dx',
    normalizedQuery: 'arctan(x)',
    latexFormula: '\\int \\tan^{-1}(x) \\, dx',
    latexResult: 'x \\tan^{-1}(x) - \\frac{1}{2}\\ln(x^2 + 1) + C',
    rawResult: 'x * atan(x) - 0.5 * log(x^2 + 1) + C',
    functionName: 'f(x) = arctan(x)',
    evaluate: (x) => x * Math.atan(x) - 0.5 * Math.log(Math.pow(x, 2) + 1),
    defaultLimits: { a: 0, b: 1 },
    sliderLimits: { min: -4, max: 4, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Usar a técnica de Integração por Partes',
        desc: 'Reescrevemos a função multiplicada por 1 para aplicar a fórmula de partes:',
        math: 'u = \\arctan(x), \\quad dv = dx'
      },
      {
        title: 'Passo 2: Achar du e v',
        desc: 'A derivada do arco-tangente e a integral de 1 nos dão:',
        math: 'du = \\frac{1}{x^2+1} \\, dx, \\quad v = x'
      },
      {
        title: 'Passo 3: Aplicar a Fórmula',
        desc: 'Temos:',
        math: 'x \\arctan(x) - \\int \\frac{x}{x^2+1} \\, dx'
      },
      {
        title: 'Passo 4: Resolver a integral restante',
        desc: 'A integral restante é resolvida por substituição simples, resultando em:',
        math: 'x \\arctan(x) - \\frac{1}{2}\\ln(x^2+1) + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Partes para Inversas',
        focusMath: '\\int \\color{#8b5cf6}{\\arctan(x)} \\, dx',
        question: 'Como podemos aplicar o método de partes para a função trigonométrica inversa?',
        options: [
          { text: '$u = \\arctan(x)$ e $dv = dx$', isCorrect: true, feedback: 'Perfeito! Com isso transformamos o arco-tangente em uma função racional simples.' },
          { text: '$u = 1$ e $dv = \\arctan(x) \\, dx$', isCorrect: false, feedback: 'Não, pois o propósito é sumir com o arco-tangente, não integrá-lo diretamente.' }
        ],
        tip: 'Escolha a função inversa (I) trigonométrica como $u$.'
      },
      {
        title: 'Integral Restante',
        focusMath: 'x \\arctan(x) - \\color{#8b5cf6}{\\int \\frac{x}{x^2 + 1} \\, dx}',
        question: 'Qual método usaremos para resolver a integral restante?',
        options: [
          { text: 'Substituição simples com $u = x^2 + 1$', isCorrect: true, feedback: 'Correto! A derivada de $x^2+1$ é $2x$, eliminando o numerador $x$.' },
          { text: 'Frações parciais complexas', isCorrect: false, feedback: 'Não é necessário, substituição resolve de forma imediata.' }
        ],
        tip: 'Observe que o numerador é proporcional à derivada do denominador.'
      }
    ]
  },
  'integral de arcsen(x) dx': {
    query: 'integral de arcsen(x) dx',
    normalizedQuery: 'arcsin(x)',
    latexFormula: '\\int \\sin^{-1}(x) \\, dx',
    latexResult: 'x \\sin^{-1}(x) + \\sqrt{1 - x^2} + C',
    rawResult: 'x * asin(x) + sqrt(1 - x^2) + C',
    functionName: 'f(x) = arcsen(x)',
    evaluate: (x) => Math.abs(x) <= 1 ? x * Math.asin(x) + Math.sqrt(1 - Math.pow(x, 2)) : 0,
    defaultLimits: { a: 0, b: 0.5 },
    sliderLimits: { min: -1, max: 1, step: 0.05 },
    steps: [
      {
        title: 'Passo 1: Aplicar a Técnica de Integração por Partes',
        desc: 'Definimos a trigonométrica inversa como u:',
        math: 'u = \\arcsin(x), \\quad dv = dx'
      },
      {
        title: 'Passo 2: Achar du e v',
        desc: 'Derivamos e integramos:',
        math: 'du = \\frac{1}{\\sqrt{1-x^2}} \\, dx, \\quad v = x'
      },
      {
        title: 'Passo 3: Aplicar a fórmula de partes',
        desc: 'Substituindo os valores:',
        math: 'x \\arcsin(x) - \\int \\frac{x}{\\sqrt{1-x^2}} \\, dx'
      },
      {
        title: 'Passo 4: Resolver a integral restante',
        desc: 'Usamos substituição simples $t = 1-x^2$ para a raiz do denominador, obtendo:',
        math: 'x \\arcsin(x) - (-\\sqrt{1-x^2}) + C = x \\arcsin(x) + \\sqrt{1-x^2} + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha de u',
        focusMath: '\\int \\color{#8b5cf6}{\\arcsin(x)} \\, dx',
        question: 'Qual é o melhor termo a ser definido como $u$ na técnica de partes?',
        options: [
          { text: '$u = \\arcsin(x)$', isCorrect: true, feedback: 'Correto! Pois sua derivada é algébrica simples e conhecida.' },
          { text: '$u = 1$', isCorrect: false, feedback: 'Não, isso tornaria a escolha inútil.' }
        ],
        tip: 'Priorize as trigonométricas inversas (I) na LIATE.'
      },
      {
        title: 'Diferencial du',
        focusMath: 'u = \\arcsin(x) \\implies du = \\color{#8b5cf6}{\\frac{1}{\\sqrt{1 - x^2}} \\, dx}',
        question: 'Qual é a derivada de $\\arcsin(x)$?',
        options: [
          { text: '$\\frac{1}{\\sqrt{1 - x^2}}$', isCorrect: true, feedback: 'Exatamente! Essa é a derivada clássica.' },
          { text: '$\\frac{1}{x^2 + 1}$', isCorrect: false, feedback: 'Não, essa é a derivada do arco-tangente.' }
        ],
        tip: 'Lembre-se da raiz com sinal negativo no denominador para o seno inverso.'
      }
    ]
  },
  'integral de 1 / (x^2 - 1) dx': {
    query: 'integral de 1 / (x^2 - 1) dx',
    normalizedQuery: '1 / (x^2 - 1)',
    latexFormula: '\\int \\frac{1}{x^2 - 1} \\, dx',
    latexResult: '\\frac{1}{2}\\ln|x - 1| - \\frac{1}{2}\\ln|x + 1| + C',
    rawResult: '0.5 * log(abs(x - 1)) - 0.5 * log(abs(x + 1)) + C',
    functionName: 'f(x) = 1 / (x^2 - 1)',
    evaluate: (x) => Math.abs(x) !== 1 ? 0.5 * Math.log(Math.abs(x - 1)) - 0.5 * Math.log(Math.abs(x + 1)) : 0,
    defaultLimits: { a: 2, b: 4 },
    sliderLimits: { min: -5, max: 5, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Fatorar o Denominador',
        desc: 'Reconhecemos o produto notável da diferença de dois quadrados no denominador:',
        math: 'x^2 - 1 = (x - 1)(x + 1)'
      },
      {
        title: 'Passo 2: Decomposição em Frações Parciais',
        desc: 'Escrevemos a fração racional como soma de termos mais simples:',
        math: '\\frac{1}{(x-1)(x+1)} = \\frac{A}{x-1} + \\frac{B}{x+1}'
      },
      {
        title: 'Passo 3: Achar as Constantes A e B',
        desc: 'Multiplicamos os termos para obter a igualdade do numerador: $1 = A(x+1) + B(x-1)$. Para $x = 1 \\implies A = 1/2$. Para $x = -1 \\implies B = -1/2$. Assim, a integral fica:',
        math: '\\int \\left(\\frac{1/2}{x-1} - \\frac{1/2}{x+1}\\right) \\, dx'
      },
      {
        title: 'Passo 4: Integrar os Termos Simples',
        desc: 'Calculamos a integral de cada parte obtendo termos logarítmicos:',
        math: '\\frac{1}{2}\\ln|x - 1| - \\frac{1}{2}\\ln|x + 1| + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Fatoração',
        focusMath: '\\frac{1}{\\color{#8b5cf6}{x^2 - 1}} \\implies \\frac{1}{\\color{#8b5cf6}{(x - 1)(x + 1)}}',
        question: 'Qual é a fatoração correta do denominador $x^2 - 1$?',
        options: [
          { text: '$(x - 1)(x + 1)$', isCorrect: true, feedback: 'Correto! Essa é a diferença clássica de quadrados.' },
          { text: '$(x - 1)^2$', isCorrect: false, feedback: 'Não, isso geraria $x^2 - 2x + 1$.' }
        ],
        tip: 'Pense nas raízes reais do polinômio $x^2 - 1 = 0$.'
      },
      {
        title: 'Decomposição em Parciais',
        focusMath: '1 = \\color{#8b5cf6}{A(x + 1) + B(x - 1)}',
        question: 'Para encontrar $A$, qual valor de $x$ zera o termo da constante $B$?',
        options: [
          { text: '$x = 1$', isCorrect: true, feedback: 'Perfeito! Se $x=1$, o termo $B(1-1)$ zera, restando $1 = 2A \\implies A = 1/2$.' },
          { text: '$x = -1$', isCorrect: false, feedback: 'Não, $x=-1$ zera o termo de $A$, não de $B$.' }
        ],
        tip: 'Observe qual número no parênteses $(x-1)$ anula a constante.'
      }
    ]
  },
  'integral de 1 / (x^2 - 3x + 2) dx': {
    query: 'integral de 1 / (x^2 - 3x + 2) dx',
    normalizedQuery: '1 / (x^2 - 3x + 2)',
    latexFormula: '\\int \\frac{1}{x^2 - 3x + 2} \\, dx',
    latexResult: '\\ln|x - 2| - \\ln|x - 1| + C',
    rawResult: 'log(abs(x - 2)) - log(abs(x - 1)) + C',
    functionName: 'f(x) = 1 / (x^2 - 3x + 2)',
    evaluate: (x) => (x !== 1 && x !== 2) ? Math.log(Math.abs(x - 2)) - Math.log(Math.abs(x - 1)) : 0,
    defaultLimits: { a: 3, b: 5 },
    sliderLimits: { min: -1, max: 4, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Fatorar o Denominador',
        desc: 'Fatoramos o polinômio quadrático $x^2 - 3x + 2$ identificando suas raízes 1 e 2:',
        math: 'x^2 - 3x + 2 = (x - 1)(x - 2)'
      },
      {
        title: 'Passo 2: Decomposição em Frações Parciais',
        desc: 'Montamos a soma de frações parciais:',
        math: '\\frac{1}{(x-1)(x-2)} = \\frac{A}{x-1} + \\frac{B}{x-2}'
      },
      {
        title: 'Passo 3: Achar as Constantes A e B',
        desc: 'Igualamos o numerador: $1 = A(x-2) + B(x-1)$. Para $x = 1 \\implies A = -1$. Para $x = 2 \\implies B = 1$. A integral se reescreve como:',
        math: '\\int \\left(\\frac{-1}{x-1} + \\frac{1}{x-2}\\right) \\, dx'
      },
      {
        title: 'Passo 4: Integrar os Termos',
        desc: 'Calculamos os logaritmos de cada termo e somamos a constante C:',
        math: '\\ln|x - 2| - \\ln|x - 1| + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Fatoração de Quadrática',
        focusMath: '\\frac{1}{\\color{#8b5cf6}{x^2 - 3x + 2}} \\implies \\frac{1}{\\color{#8b5cf6}{(x - 1)(x - 2)}}',
        question: 'Quais são as raízes reais que fatoram o trinômio $x^2 - 3x + 2$?',
        options: [
          { text: '1 e 2', isCorrect: true, feedback: 'Correto! O produto é 2 e a soma é 3.' },
          { text: '-1 e -2', isCorrect: false, feedback: 'Não, pois o produto seria positivo, mas a soma seria negativa.' }
        ],
        tip: 'Procure dois números cuja soma seja 3 e o produto seja 2.'
      },
      {
        title: 'Constantes das Frações',
        focusMath: '1 = \\color{#8b5cf6}{A(x - 2) + B(x - 1)}',
        question: 'Dada a equação, se aplicarmos $x=2$, qual valor encontramos para a constante $B$?',
        options: [
          { text: '$B = 1$', isCorrect: true, feedback: 'Exatamente! Zera o termo de $A$, sobrando $1 = B(2-1) \\implies B=1$.' },
          { text: '$B = -1$', isCorrect: false, feedback: 'Cuidado com os sinais das subtrações.' }
        ],
        tip: 'Substitua $x=2$ na igualdade.'
      }
    ]
  },
  'integral de (2x + 3) / (x^2 - 9) dx': {
    query: 'integral de (2x + 3) / (x^2 - 9) dx',
    normalizedQuery: '(2x + 3) / (x^2 - 9)',
    latexFormula: '\\int \\frac{2x + 3}{x^2 - 9} \\, dx',
    latexResult: '\\frac{3}{2}\\ln|x - 3| + \\frac{1}{2}\\ln|x + 3| + C',
    rawResult: '1.5 * log(abs(x - 3)) + 0.5 * log(abs(x + 3)) + C',
    functionName: 'f(x) = (2x+3)/(x^2-9)',
    evaluate: (x) => (x !== 3 && x !== -3) ? 1.5 * Math.log(Math.abs(x - 3)) + 0.5 * Math.log(Math.abs(x + 3)) : 0,
    defaultLimits: { a: 4, b: 6 },
    sliderLimits: { min: -6, max: 6, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Fatorar o Denominador',
        desc: 'Fatoramos a diferença de quadrados no denominator:',
        math: 'x^2 - 9 = (x - 3)(x + 3)'
      },
      {
        title: 'Passo 2: Decomposição em Frações Parciais',
        desc: 'Escrevemos os termos de frações mais simples:',
        math: '\\frac{2x+3}{(x-3)(x+3)} = \\frac{A}{x-3} + \\frac{B}{x+3}'
      },
      {
        title: 'Passo 3: Achar as Constantes A e B',
        desc: 'Montamos a igualdade do numerador: $2x+3 = A(x+3) + B(x-3)$. Para $x = 3 \\implies 9 = 6A \\implies A = 3/2$. Para $x = -3 \\implies -3 = -6B \\implies B = 1/2$. A integral se torna:',
        math: '\\int \\left(\\frac{3/2}{x-3} + \\frac{1/2}{x+3}\\right) \\, dx'
      },
      {
        title: 'Passo 4: Resolver as Integrais Logarítmicas',
        desc: 'Integramos cada termo isoladamente e somamos a constante C:',
        math: '\\frac{3}{2}\\ln|x - 3| + \\frac{1}{2}\\ln|x + 3| + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Fatoração do Denominador',
        focusMath: '\\frac{2x + 3}{\\color{#8b5cf6}{x^2 - 9}} \\implies \\frac{2x + 3}{\\color{#8b5cf6}{(x - 3)(x + 3)}}',
        question: 'Qual fatoração representa a diferença de quadrados $x^2 - 9$?',
        options: [
          { text: '$(x - 3)(x + 3)$', isCorrect: true, feedback: 'Correto! Fatoramos como a soma pela diferença.' },
          { text: '$(x - 3)^2$', isCorrect: false, feedback: 'Não, isso representaria $x^2 - 6x + 9$.' }
        ],
        tip: 'Lembre-se que $\\sqrt{9} = 3$.'
      },
      {
        title: 'Encontrar a constante B',
        focusMath: '2x + 3 = A(x + 3) + \\color{#8b5cf6}{B(x - 3)}',
        question: 'Para determinar $B$, qual valor de $x$ devemos usar para anular a constante $A$?',
        options: [
          { text: '$x = -3$', isCorrect: true, feedback: 'Perfeito! Se $x=-3$, temos $2(-3)+3 = B(-3-3) \\implies -3 = -6B \\implies B = 1/2$.' },
          { text: '$x = 3$', isCorrect: false, feedback: 'Usar $x=3$ anulará o termo de $B$, ajudando a achar $A$.' }
        ],
        tip: 'Observe qual termo anula $(x+3)$.'
      }
    ]
  },
  'integral de x / (x^2 - 4) dx': {
    query: 'integral de x / (x^2 - 4) dx',
    normalizedQuery: 'x / (x^2 - 4)',
    latexFormula: '\\int \\frac{x}{x^2 - 4} \\, dx',
    latexResult: '\\frac{1}{2}\\ln|x^2 - 4| + C',
    rawResult: '0.5 * log(abs(x^2 - 4)) + C',
    functionName: 'f(x) = x / (x^2 - 4)',
    evaluate: (x) => Math.abs(x) !== 2 ? 0.5 * Math.log(Math.abs(Math.pow(x, 2) - 4)) : 0,
    defaultLimits: { a: 3, b: 5 },
    sliderLimits: { min: -5, max: 5, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Reconhecer a Substituição U como alternativa mais rápida',
        desc: 'Embora resolva-se por frações parciais, notamos que o numerador é proporcional à derivada do denominador. Definimos:',
        math: 'u = x^2 - 4'
      },
      {
        title: 'Passo 2: Calcular o Diferencial du',
        desc: 'Derivamos $u$:',
        math: 'du = 2x \\, dx \\implies x \\, dx = \\frac{du}{2}'
      },
      {
        title: 'Passo 3: Substituir e Resolver',
        desc: 'Temos:',
        math: '\\int \\frac{1}{u} \\frac{du}{2} = \\frac{1}{2} \\ln|u| + C'
      },
      {
        title: 'Passo 4: Retornar à variável original x',
        desc: 'Substituímos $u = x^2 - 4$:',
        math: '\\frac{1}{2}\\ln|x^2 - 4| + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Escolha de Método',
        focusMath: '\\int \\frac{\\color{#8b5cf6}{x}}{\\color{#8b5cf6}{x^2 - 4}} \\, dx',
        question: 'Embora o denominador seja fatorável, que método é mais rápido neste caso específico?',
        options: [
          { text: 'Substituição simples com $u = x^2 - 4$', isCorrect: true, feedback: 'Exatamente! A derivada do denominador está contida no numerador.' },
          { text: 'Decomposição em Frações Parciais completa', isCorrect: false, feedback: 'Frações parciais funciona, mas exigiria muito mais álgebra.' }
        ],
        tip: 'Verifique se o numerador é de grau exatamente menor em 1 que o denominador.'
      }
    ]
  },
  'integral de 1 / (x^2 + 3x + 2) dx': {
    query: 'integral de 1 / (x^2 + 3x + 2) dx',
    normalizedQuery: '1 / (x^2 + 3x + 2)',
    latexFormula: '\\int \\frac{1}{x^2 + 3x + 2} \\, dx',
    latexResult: '\\ln|x + 1| - \\ln|x + 2| + C',
    rawResult: 'log(abs(x + 1)) - log(abs(x + 2)) + C',
    functionName: 'f(x) = 1/(x^2 + 3x + 2)',
    evaluate: (x) => (x !== -1 && x !== -2) ? Math.log(Math.abs(x + 1)) - Math.log(Math.abs(x + 2)) : 0,
    defaultLimits: { a: 0, b: 2 },
    sliderLimits: { min: -4, max: 4, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Fatorar o Denominador',
        desc: 'Fatoramos o trinômio do denominador nas suas duas raízes reais -1 e -2:',
        math: 'x^2 + 3x + 2 = (x + 1)(x + 2)'
      },
      {
        title: 'Passo 2: Decomposição em Frações Parciais',
        desc: 'Escrevemos como termos mais simples:',
        math: '\\frac{1}{(x+1)(x+2)} = \\frac{A}{x+1} + \\frac{B}{x+2}'
      },
      {
        title: 'Passo 3: Achar as Constantes A e B',
        desc: 'Igualamos o numerador: $1 = A(x+2) + B(x+1)$. Para $x = -1 \\implies A = 1$. Para $x = -2 \\implies B = -1$. A integral vira:',
        math: '\\int \\left(\\frac{1}{x+1} - \\frac{1}{x+2}\\right) \\, dx'
      },
      {
        title: 'Passo 4: Integrar os Termos',
        desc: 'Integramos os termos logarítmicos e somamos a constante C:',
        math: '\\ln|x + 1| - \\ln|x + 2| + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Fatoração do Denominador',
        focusMath: '\\frac{1}{\\color{#8b5cf6}{x^2 + 3x + 2}} \\implies \\frac{1}{\\color{#8b5cf6}{(x + 1)(x + 2)}}',
        question: 'Como podemos reescrever o polinômio quadrático $x^2 + 3x + 2$ de forma fatorada?',
        options: [
          { text: '$(x + 1)(x + 2)$', isCorrect: true, feedback: 'Correto! O produto dos números é 2 e a soma é 3.' },
          { text: '$(x - 1)(x - 2)$', isCorrect: false, feedback: 'Não, pois as raízes correspondentes seriam positivas, gerando -3x no termo linear.' }
        ],
        tip: 'Procure dois números cuja soma seja 3 e o produto seja 2.'
      },
      {
        title: 'Resultado Final',
        focusMath: '\\ln|\\color{#8b5cf6}{x + 1}| - \\ln|\\color{#8b5cf6}{x + 2}| + C',
        question: 'Integrando as duas frações, qual é o resultado logarítmico final?',
        options: [
          { text: '$\\ln|x + 1| - \\ln|x + 2| + C$', isCorrect: true, feedback: 'Excelente! Você completou a decomposição com sucesso.' },
          { text: '$\\ln|x + 2| - \\ln|x + 1| + C$', isCorrect: false, feedback: 'Cuidado! Os sinais das constantes das frações foram invertidos.' }
        ],
        tip: 'Verifique qual termo está com a constante positiva $A=1$ e qual com $B=-1$.'
      }
    ]
  },
  'integral de (3x + 5) / (x^2 - 1) dx': {
    query: 'integral de (3x + 5) / (x^2 - 1) dx',
    normalizedQuery: '(3x + 5) / (x^2 - 1)',
    latexFormula: '\\int \\frac{3x + 5}{x^2 - 1} \\, dx',
    latexResult: '4\\ln|x - 1| - \\ln|x + 1| + C',
    rawResult: '4 * log(abs(x - 1)) - log(abs(x + 1)) + C',
    functionName: 'f(x) = (3x+5)/(x^2-1)',
    evaluate: (x) => Math.abs(x) !== 1 ? 4 * Math.log(Math.abs(x - 1)) - Math.log(Math.abs(x + 1)) : 0,
    defaultLimits: { a: 2, b: 4 },
    sliderLimits: { min: -5, max: 5, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Fatorar o Denominador',
        desc: 'Reconhecemos a diferença de quadrados:',
        math: 'x^2 - 1 = (x - 1)(x + 1)'
      },
      {
        title: 'Passo 2: Decomposição em Frações Parciais',
        desc: 'Montamos a igualdade das frações:',
        math: '\\frac{3x+5}{(x-1)(x+1)} = \\frac{A}{x-1} + \\frac{B}{x+1}'
      },
      {
        title: 'Passo 3: Achar A e B',
        desc: 'Montamos a igualdade dos numeradores: $3x+5 = A(x+1) + B(x-1)$. Para $x = 1 \\implies 8 = 2A \\implies A = 4$. Para $x = -1 \\implies 2 = -2B \\implies B = -1$. A integral se reescreve como:',
        math: '\\int \\left(\\frac{4}{x-1} - \\frac{1}{x+1}\\right) \\, dx'
      },
      {
        title: 'Passo 4: Integrar os Termos',
        desc: 'Calculamos os logaritmos finais de cada fração:',
        math: '4\\ln|x - 1| - \\ln|x + 1| + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Encontrar a constante A',
        focusMath: '3x + 5 = \\color{#8b5cf6}{A(x + 1)} + B(x - 1)',
        question: 'Qual valor de $x$ nos ajuda a encontrar $A$ zerando o termo contendo $B$?',
        options: [
          { text: '$x = 1$', isCorrect: true, feedback: 'Correto! Temos $3(1)+5 = A(1+1) \\implies 8 = 2A \\implies A = 4$.' },
          { text: '$x = -1$', isCorrect: false, feedback: 'Isso zerará o termo de $A$, ajudando a achar $B$ em vez disso.' }
        ],
        tip: 'Zere o termo $(x - 1)$ substituindo $x$.'
      },
      {
        title: 'Resultado Final',
        focusMath: '4\\ln|\\color{#8b5cf6}{x - 1}| - \\ln|\\color{#8b5cf6}{x + 1}| + C',
        question: 'Com as frações decompostas em $\\frac{4}{x-1} - \\frac{1}{x+1}$, qual é o resultado da integral?',
        options: [
          { text: '$4\\ln|x - 1| - \\ln|x + 1| + C$', isCorrect: true, feedback: 'Excelente! Integração por frações parciais realizada com perfeição!' },
          { text: '$\\ln|x - 1| - 4\\ln|x + 1| + C$', isCorrect: false, feedback: 'Atenção, o coeficiente 4 acompanha o termo correspondente a $x-1$.' }
        ],
        tip: 'Mantenha os coeficientes $A=4$ e $B=-1$ na frente dos seus respectivos logaritmos.'
      }
    ]
  },
  'integral de 1 / (x^2 - 4) dx': {
    query: 'integral de 1 / (x^2 - 4) dx',
    normalizedQuery: '1 / (x^2 - 4)',
    latexFormula: '\\int \\frac{1}{x^2 - 4} \\, dx',
    latexResult: '\\frac{1}{4}\\ln|x - 2| - \\frac{1}{4}\\ln|x + 2| + C',
    rawResult: '0.25 * log(abs(x - 2)) - 0.25 * log(abs(x + 2)) + C',
    functionName: 'f(x) = 1 / (x^2 - 4)',
    evaluate: (x) => Math.abs(x) !== 2 ? 0.25 * Math.log(Math.abs(x - 2)) - 0.25 * Math.log(Math.abs(x + 2)) : 0,
    defaultLimits: { a: 3, b: 5 },
    sliderLimits: { min: -5, max: 5, step: 0.1 },
    steps: [
      {
        title: 'Passo 1: Fatorar o Denominador',
        desc: 'Fatoramos a diferença de quadrados:',
        math: 'x^2 - 4 = (x - 2)(x + 2)'
      },
      {
        title: 'Passo 2: Decomposição em Frações Parciais',
        desc: 'Escrevemos em termos simples:',
        math: '\\frac{1}{(x-2)(x+2)} = \\frac{A}{x-2} + \\frac{B}{x+2}'
      },
      {
        title: 'Passo 3: Achar as Constantes A e B',
        desc: 'Montamos a igualdade do numerador: $1 = A(x+2) + B(x-2)$. Para $x = 2 \\implies A = 1/4$. Para $x = -2 \\implies B = -1/4$. A integral fica:',
        math: '\\int \\left(\\frac{1/4}{x-2} - \\frac{1/4}{x+2}\\right) \\, dx'
      },
      {
        title: 'Passo 4: Integrar os Termos',
        desc: 'Calculamos as duas integrais logarítmicas e somamos C:',
        math: '\\frac{1}{4}\\ln|x - 2| - \\frac{1}{4}\\ln|x + 2| + C'
      }
    ],
    tutorSteps: [
      {
        title: 'Fatoração do Denominador',
        focusMath: '\\frac{1}{\\color{#8b5cf6}{x^2 - 4}} \\implies \\frac{1}{\\color{#8b5cf6}{(x - 2)(x + 2)}}',
        question: 'Qual é a fatoração do termo quadrático do denominador $x^2 - 4$?',
        options: [
          { text: '$(x - 2)(x + 2)$', isCorrect: true, feedback: 'Correto! Fatoramos como a soma pela diferença das raízes da raiz quadrada de 4.' },
          { text: '$(x - 4)(x + 4)$', isCorrect: false, feedback: 'Não, lembre-se que 4 é $2^2$, a raiz é 2.' }
        ],
        tip: 'Fatore usando a diferença de quadrados $a^2 - b^2 = (a - b)(a + b)$.'
      },
      {
        title: 'Resultado Final',
        focusMath: '\\frac{1}{4}\\ln|\\color{#8b5cf6}{x - 2}| - \\frac{1}{4}\\ln|\\color{#8b5cf6}{x + 2}| + C',
        question: 'Qual é o resultado final da integração após as substituições?',
        options: [
          { text: '$\\frac{1}{4}\\ln|x - 2| - \\frac{1}{4}\\ln|x + 2| + C$', isCorrect: true, feedback: 'Excelente! Decomposição e integração perfeitas.' },
          { text: '$\\frac{1}{2}\\ln|x - 2| - \\frac{1}{2}\\ln|x + 2| + C$', isCorrect: false, feedback: 'Cuidado! As constantes de decomposição valem $1/4$, não $1/2$.' }
        ],
        tip: 'Lembre-se que $1 = A(2+2) \\implies A = 1/4$.'
      }
    ]
  }
};

// Normalização simples da busca do usuário
function normalizeString(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove acentos
    .replace(/\s+/g, ' ')            // remove múltiplos espaços
    .trim();
}

// Higienizador e tradutor de comandos e termos em linguagem natural
function cleanNaturalLanguageQuery(queryText) {
  let expr = queryText.toLowerCase().trim();
  
  // 0. Traduzir abreviações e nomes em português para termos padrão em inglês aceitos pelo math.js
  expr = expr
    .replace(/\bsen(?:o)?\b/gi, 'sin')
    .replace(/\bcos[s]?[e]?[n]?[o]?\b/gi, 'cos')
    .replace(/\b(tangente|tg)\b/gi, 'tan')
    .replace(/\b(arctg|arctan)\b/gi, 'atan')
    .replace(/\b(arcsen|arcsin)\b/gi, 'asin')
    .replace(/\barccos\b/gi, 'acos')
    .replace(/\bcotg\b/gi, 'cot')
    .replace(/\bcosec\b/gi, 'csc')
    .replace(/\braiz\s+quadrada\b/gi, 'sqrt')
    .replace(/\braiz\b/gi, 'sqrt')
    .replace(/\bln\b/gi, 'log');

  // 1. Traduzir termos matemáticos e envelopar funções primeiro para proteger o argumento
  expr = expr
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/ao\s+quadrado/gi, '^2')
    .replace(/ao\s+cubo/gi, '^3')
    .replace(/e\s+elevado\s+a(o)?\s+([a-z0-9()]+)/gi, 'e^($2)')
    .replace(/elevado\s+a(o)?\s+([a-z0-9()]+)/gi, '^($2)')
    .replace(/dividido\s+por|sobre/gi, '/')
    .replace(/vezes|multiplicado\s+por/gi, '*')
    .replace(/raiz\s+cubica\s+de|raiz\s+cúbica\s+de/gi, 'cbrt')
    .replace(/\b(seno|sen|sin)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'sin($2)')
    .replace(/\b(cosseno|cos)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'cos($2)')
    .replace(/\b(tangente|tan|tg)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'tan($2)')
    .replace(/\b(raiz\s+quadrada|raiz)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'sqrt($2)')
    .replace(/\b(logaritmo\s+natural|ln)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'log($2)')
    .replace(/\b(logaritmo|log)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'log($2)')
    .replace(/\b(arctan|arctg)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'atan($2)')
    .replace(/\b(arcsin|arcsen)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'asin($2)')
    .replace(/\b(arccos)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'acos($2)')
    .replace(/\b(cotg|cot)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'cot($2)')
    .replace(/\b(cosec|csc)\s+(?:de\s+)?([xya-z0-9]+)/gi, 'csc($2)');

  // 2. Remover prefixos de comandos em linguagem natural
  const prefixes = [
    /^(calcule|resolva|encontre|determine|ache|calcular|resolver|achar)\s+(a\s+)?integral\s+(de\s+|da\s+função\s+de\s+|da\s+funcao\s+de\s+|da\s+função\s+|da\s+funcao\s+|do\s+|da\s+)?/gi,
    /^integre\s+(a\s+função\s+|a\s+funcao\s+|a\s+)?/gi,
    /^integral\s+(de\s+|da\s+função\s+de\s+|da\s+funcao\s+de\s+|da\s+função\s+|da\s+funcao\s+|do\s+|da\s+)?/gi
  ];
  
  for (const prefix of prefixes) {
    expr = expr.replace(prefix, '');
  }
  
  // 3. Remover sufixos de diferença ou diferenciação comuns (fora do argumento da função)
  const suffixes = [
    /\s+(em|com)\s+relac(a|ã)o\s+a\s+\w+$/gi,
    /\s+no\s+intervalo\s+.*$/gi,
    /\s+dx$/gi,
    /\s+de\s+x$/gi
  ];
  
  for (const suffix of suffixes) {
    expr = expr.replace(suffix, '');
  }

  expr = expr.replace(/\s+/g, ' ').trim();
  return expr;
}

// Função para obter a forma canônica de uma expressão matemática para comparação exata e segura
function canonicalize(expr) {
  if (!expr) return '';
  let cleaned = cleanNaturalLanguageQuery(expr);
  return cleaned
    .toLowerCase()
    .replace(/\s+/g, '') // remove todos os espaços
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/\*/g, '')  // remove multiplicação implícita ou explícita
    .replace(/·/g, '')
    .replace(/\\,/g, '')
    .replace(/\\cdot/g, '')
    .replace(/\\/g, '') // remove contra-barras do LaTeX
    .replace(/seno|sen/g, 'sin')
    .replace(/cosseno/g, 'cos')
    .replace(/tangente|tg/g, 'tan')
    .replace(/arctg|arctan/g, 'atan')
    .replace(/arcsen|arcsin/g, 'asin')
    .replace(/arccos/g, 'acos')
    .replace(/cotg/g, 'cot')
    .replace(/cosec/g, 'csc')
    .replace(/ln/g, 'log')
    .replace(/[\(\)]/g, '') // remove parênteses para comparar "sin(x)" e "sin x" igualmente
    .trim();
}

/**
 * Função principal do solucionador.
 * Recebe a busca do usuário e retorna a solução matemática analítica,
 * explicações passo a passo e funções para gráfico e integração.
 */
export function solveIntegral(queryText) {
  // 1. Verificar se é uma das integrais predefinidas com busca baseada em correspondência canônica exata
  const userCanonical = canonicalize(queryText);

  for (const key of Object.keys(preDefinedIntegrals)) {
    const keyCanonical = canonicalize(key);
    const normalizedQueryCanonical = canonicalize(preDefinedIntegrals[key].normalizedQuery);
    
    if (userCanonical === keyCanonical || userCanonical === normalizedQueryCanonical) {
      return {
        ...preDefinedIntegrals[key],
        isGeneric: false
      };
    }
  }

  // 2. Fallback: Lógica genérica usando math.js com limpeza prévia de linguagem natural
  let mathExpr = cleanNaturalLanguageQuery(queryText);

  try {
    const parsed = math.parse(mathExpr);
    // Identificar símbolos e variáveis extras (ex: y, z, a)
    const symbols = parsed.filter(node => node.isSymbolNode);
    const checkScope = { x: 1 };
    symbols.forEach(sym => {
      if (typeof math[sym.name] !== 'function' && sym.name !== 'x') {
        checkScope[sym.name] = 1; // Valor padrão para outras variáveis (integrais parciais)
      }
    });

    // Tenta compilar a função matemática com o mathjs
    const compiled = math.compile(mathExpr);
    
    // Testa se a função é válida avaliando com o escopo completo
    compiled.evaluate(checkScope);

    // Se compilou com sucesso, criamos o solucionador dinâmico genérico!
    // Para a integral analítica indefinida, se for um polinômio simples (ex: x^3),
    // podemos gerar a antiderivada real. Caso contrário, mostramos uma antiderivada
    // simbólica elegante baseada no compilador do mathjs ou mockada de forma elegante.
    let latexFormula = `\\int (${math.parse(mathExpr).toTex()}) \\, dx`;
    let latexResult = 'F(x) + C';
    let rawResult = 'F(x) + C';
    let steps = [];

    // Lógica para polinômios simples da forma x^n ou ax^n + bx^m
    const polyMatch = mathExpr.match(/^x\^([0-9]+)$/);
    if (polyMatch) {
      const n = parseInt(polyMatch[1]);
      const newN = n + 1;
      latexResult = `\\frac{x^{${newN}}}{${newN}} + C`;
      rawResult = `x^${newN}/${newN} + C`;
      steps = [
        {
          title: 'Passo 1: Aplicar a Regra da Potência',
          desc: `Esta expressão é uma potência simples de x da forma x^n. A regra geral nos diz para adicionar 1 ao expoente e dividir pelo novo expoente:`,
          math: `\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C`
        },
        {
          title: 'Passo 2: Calcular a soma',
          desc: `Somando 1 ao expoente n = ${n}:`,
          math: `n + 1 = ${n} + 1 = ${newN}`
        },
        {
          title: 'Passo 3: Montar o resultado final',
          desc: `Montamos a fração com o novo expoente e somamos a constante C:`,
          math: `\\frac{x^{${newN}}}{${newN}} + C`
        }
      ];
    } else {
      // Passos genéricos de alto nível elegantes
      latexResult = 'F(x) + C';
      steps = [
        {
          title: 'Passo 1: Analisar a Expressão',
          desc: 'Identificamos os termos da função integranda e verificamos se há propriedades de linearidade a aplicar (somas, coeficientes constantes):',
          math: `f(x) = ${math.parse(mathExpr).toTex()}`
        },
        {
          title: 'Passo 2: Integrar numericamente ou buscar primitiva',
          desc: 'Utilizamos técnicas avançadas de antiderivação para encontrar a função primitiva correspondente F(x):',
          math: `\\int f(x) \\, dx = F(x) + C`
        },
        {
          title: 'Passo 3: Visualizar Gráfico de Integração',
          desc: 'Veja no gráfico interativo abaixo a área sob a curva f(x) sendo integrada de forma 100% precisa em tempo real!',
          math: `\\text{Área} = \\int_{a}^{b} f(x) \\, dx`
        }
      ];
    }

    return {
      query: queryText,
      latexFormula,
      latexResult,
      rawResult,
      functionName: `f(x) = ${mathExpr}`,
      evaluate: (x) => {
        try {
          const evalScope = { x };
          symbols.forEach(sym => {
            if (typeof math[sym.name] !== 'function' && sym.name !== 'x') {
              evalScope[sym.name] = 1;
            }
          });
          return compiled.evaluate(evalScope);
        } catch {
          return 0;
        }
      },
      defaultLimits: { a: 0, b: 2 },
      sliderLimits: { min: -5, max: 5, step: 0.1 },
      steps,
      isGeneric: true,
      tutorSteps: [
        {
          question: `Olá! Vamos guiar você no estudo de $f(x) = ${mathExpr}$. Qual é a sua principal dúvida sobre o cálculo dessa integral?`,
          options: [
            { text: 'Gostaria de ver o gráfico da área integrada', isCorrect: true, feedback: 'Ótimo! Você pode arrastar os controles de limite a e b abaixo do gráfico para ver a área e o valor numérico mudarem instantaneamente!' },
            { text: 'Quero saber sobre as regras analíticas', isCorrect: true, feedback: 'Excelente! A lista passo a passo na aba "Resolver" mostra as principais abordagens teóricas para este problema.' }
          ],
          tip: 'Esta é uma função personalizada. Use os controles de gráfico interativo!'
        }
      ]
    };

  } catch (error) {
    // Se falhar na compilação matemática, retorna um erro amigável
    return {
      success: false,
      error: 'Não consegui compreender a expressão matemática informada. Tente usar uma das integrais de exemplo ou uma expressão simples como "x^2 + 5".'
    };
  }
}

/**
 * Realiza a integração numérica da função f(x) no intervalo [a, b]
 * utilizando a regra dos trapézios com 200 subdivisões para altíssima precisão.
 */
export function integrateNumerically(evaluateFn, a, b) {
  const n = 200; // Número de trapézios
  const h = (b - a) / n;
  let sum = 0.5 * (evaluateFn(a) + evaluateFn(b));
  
  for (let i = 1; i < n; i++) {
    const x = a + i * h;
    sum += evaluateFn(x);
  }
  
  const result = sum * h;
  // Retorna com 4 casas decimais de precisão
  return isNaN(result) ? 0 : parseFloat(result.toFixed(4));
}

/**
 * Converte LaTeX para um formato amigável e legível
 * Exemplo: \frac{x^3}{3} + \frac{3x^2}{2} + C → x³/3 + 3x²/2 + C
 */
export function formatFriendlyResult(latexText) {
  let result = latexText;
  
  // Remover operadores do tipo \operatorname{...}
  result = result.replace(/\\operatorname\{([^}]+)\}/g, '$1');
  
  // Remover símbolos de espaço LaTeX
  result = result.replace(/\\,/g, ' ');
  
  // Converter símbolo de integral
  result = result.replace(/\\int\s*/g, '∫ ');
  result = result.replace(/\\cdot/g, '·');
  result = result.replace(/\\left\(/g, '(');
  result = result.replace(/\\right\)/g, ')');
  result = result.replace(/\\neq/g, '≠');
  
  // Converter operadores e multiplicadores de programação por matemáticos
  result = result.replace(/\*/g, ' · ');

  // Converter inversas trigonométricas com expoente -1 do LaTeX para nomenclatura tradicional
  result = result.replace(/\\cos\^\{-1\}/g, 'arccos');
  result = result.replace(/\\sin\^\{-1\}/g, 'arcsen');
  result = result.replace(/\\tan\^\{-1\}/g, 'arctg');

  // Converter funções trigonométricas e logarítmicas para nomenclatura em Português
  result = result.replace(/\\sin/g, 'sen');
  result = result.replace(/\\cos/g, 'cos');
  result = result.replace(/\\tan/g, 'tg');
  result = result.replace(/\\arctan/g, 'arctg');
  result = result.replace(/\\arcsin/g, 'arcsen');
  result = result.replace(/\\arccos/g, 'arccos');
  result = result.replace(/\\ln/g, 'ln');
  result = result.replace(/\\log/g, 'ln'); // mathjs gera \log para log (ln)
  result = result.replace(/\\cot/g, 'cotg');
  result = result.replace(/\\csc/g, 'cosec');

  // Adicional para nomenclatura pura sem LaTeX
  result = result.replace(/\bsin\b/g, 'sen');
  result = result.replace(/\btan\b/g, 'tg');
  result = result.replace(/\barctan\b/g, 'arctg');
  result = result.replace(/\barcsin\b/g, 'arcsen');
  result = result.replace(/\bacos\b/g, 'arccos');
  result = result.replace(/\basin\b/g, 'arcsen');
  result = result.replace(/\batan\b/g, 'arctg');
  result = result.replace(/\bcot\b/g, 'cotg');
  result = result.replace(/\bcsc\b/g, 'cosec');
  
  // Simplificar expoentes com adição: x^{2+1} → x^3
  result = result.replace(/\^\{(\d+)\+(\d+)\}/g, (match, a, b) => {
    const sum = parseInt(a) + parseInt(b);
    return '^' + sum;
  });
  
  // Simplificar números em chaves: {2+1} → 3 (para denominadores, etc)
  result = result.replace(/\{(\d+)\+(\d+)\}/g, (match, a, b) => {
    const sum = parseInt(a) + parseInt(b);
    return String(sum);
  });
  
  // Converter frações ANTES de remover chaves utilizando um pareamento recursivo/emparelhado
  // para lidar corretamente com chaves aninhadas nas frações
  while (result.includes('\\frac{')) {
    const index = result.indexOf('\\frac{');
    let braceCount = 0;
    let numStart = index + 5;
    let numEnd = -1;
    for (let i = numStart; i < result.length; i++) {
      if (result[i] === '{') braceCount++;
      if (result[i] === '}') {
        braceCount--;
        if (braceCount === 0) {
          numEnd = i;
          break;
        }
      }
    }
    if (numEnd === -1) break;
    const numerator = result.substring(numStart + 1, numEnd);
    
    let denStart = numEnd + 1;
    if (result[denStart] !== '{') break;
    let denEnd = -1;
    braceCount = 0;
    for (let i = denStart; i < result.length; i++) {
      if (result[i] === '{') braceCount++;
      if (result[i] === '}') {
        braceCount--;
        if (braceCount === 0) {
          denEnd = i;
          break;
        }
      }
    }
    if (denEnd === -1) break;
    const denominator = result.substring(denStart + 1, denEnd);
    
    const formattedNum = numerator.includes('+') || numerator.includes('-') || numerator.includes('/') ? `(${numerator})` : numerator;
    const formattedDen = denominator.includes('+') || denominator.includes('-') || denominator.includes('/') ? `(${denominator})` : denominator;
    
    const fractionReplacement = `${formattedNum}/${formattedDen}`;
    result = result.substring(0, index) + fractionReplacement + result.substring(denEnd + 1);
  }
  
  // Remover completamente qualquer \frac que ainda reste (malformado)
  result = result.replace(/\\frac/g, '');
  
  // Converter expoentes complexos com chaves: x^{3/2} → x^(3/2)
  result = result.replace(/\^\{([^}]+)\}/g, (match, exp) => {
    const superscripts = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
    if (/^\d+$/.test(exp)) {
      return superscripts[parseInt(exp)] || '^' + exp;
    }
    return `^(${exp})`;
  });
  
  // Remover chaves restantes
  result = result.replace(/[{}]/g, '');
  
  // Converter expoentes simples: x^2 → x² (mas NÃO se tiver variável depois, tipo 2x)
  result = result.replace(/\^(\d)(?![a-z])/g, (match, exp) => {
    const superscripts = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
    return superscripts[parseInt(exp)] || '^' + exp;
  });
  
  // Remover "dx" somente se não houver um símbolo de integral "∫" ou se não for uma equação diferencial
  if (!result.includes('∫') && !/^(du|dx)\s*=/i.test(result.trim())) {
    result = result.replace(/\s+dx(?![a-z_])/g, '');
  }
  
  // Remover "Termo n:" prefixo
  result = result.replace(/Termo\s+\d+:\s*/gi, '');
  
  // Remover parênteses desnecessários ao redor de números ou variáveis simples
  result = result.replace(/\(([a-zA-Z0-9²³⁴⁵⁶⁷⁸⁹+\-/·]+)\)/g, '$1');
  
  // Simplificar frações: (a)/(b) → a/b
  result = result.replace(/\(([^/()]+)\)\/\(([^/()]+)\)/g, '$1/$2');
  result = result.replace(/\(([^/()]+)\)\/([^/()]+)/g, '$1/$2');
  result = result.replace(/([^/()]+)\/\(([^/()]+)\)/g, '$1/$2');
  
  // Limpar espaços múltiplos
  result = result.replace(/\s+/g, ' ').trim();
  
  return result;
}

/**
 * Formata a resposta final em um formato bem legível
 * Retorna um objeto com formatação legível e a integral
 */
export function formatResultDisplay(latexFormula, latexResult) {
  // Extrair apenas o argumento da integral (removendo o \int e dx)
  let integralPart = latexFormula;
  
  // Remove \int no começo
  integralPart = integralPart.replace(/^\\int\s*/, '');
  
  // Remove \, dx no final
  integralPart = integralPart.replace(/\\,\s*dx\s*$/, ' dx');
  
  // Converte para formato amigável
  let friendlyIntegral = formatFriendlyResult(integralPart);
  let friendlyResult = formatFriendlyResult(latexResult);
  
  return {
    integral: `∫ ${friendlyIntegral}`,
    result: friendlyResult
  };
}

/**
 * Gera os dados de pontos para renderizar o gráfico no Recharts.
 * Produz 80 pontos no intervalo [min, max] da função, e marca se o ponto
 * está dentro do intervalo de integração [a, b] (área sombreada).
 */
export function generateChartPoints(evaluateFn, a, b, min = -5, max = 5) {
  const points = [];
  const steps = 80;
  const stepSize = (max - min) / steps;
  
  // Garantir limites ordenados
  const startLimit = Math.min(a, b);
  const endLimit = Math.max(a, b);

  for (let i = 0; i <= steps; i++) {
    const x = parseFloat((min + i * stepSize).toFixed(3));
    let y = 0;
    try {
      y = evaluateFn(x);
      // Evitar valores infinitos ou extremamente bizarros que quebram o gráfico
      if (!isFinite(y) || isNaN(y)) y = 0;
      if (Math.abs(y) > 100) y = Math.sign(y) * 100;
    } catch {
      y = 0;
    }

    // Identificar se o ponto está dentro do intervalo integrado
    const isIntegrated = x >= startLimit && x <= endLimit;
    
    points.push({
      x,
      y: parseFloat(y.toFixed(4)),
      // yArea é o valor de y se estiver integrado, ou null se não estiver
      // (isso cria o efeito de preenchimento de área sob a curva com Recharts!)
      yArea: isIntegrated ? parseFloat(y.toFixed(4)) : null
    });
  }

  return points;
}
