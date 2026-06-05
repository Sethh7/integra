import { solveIntegral } from './src/mathSolver.js';

const testCases = [
  // Substituição de Variável (Substitution U) - 35 casos
  { id: 1, type: 'Substituição U', query: 'integral de x * e^(x^2) dx' },
  { id: 2, type: 'Substituição U', query: 'integral de ln(x)/x dx' },
  { id: 3, type: 'Substituição U', query: 'integral de sen(x)^3 * cos(x) dx' },
  { id: 4, type: 'Substituição U', query: 'integral de x / (x^2 + 1) dx' },
  { id: 5, type: 'Substituição U', query: 'integral de 2x * raiz(x^2 + 1) dx' },
  { id: 6, type: 'Substituição U', query: 'integral de cos(ln(x))/x dx' },
  { id: 7, type: 'Substituição U', query: 'integral de x^2 * (x^3 + 5)^4 dx' },
  { id: 8, type: 'Substituição U', query: 'integral de sec(x)^2 * tan(x) dx' },
  { id: 9, type: 'Substituição U', query: 'integral de e^x / (e^x + 1) dx' },
  { id: 10, type: 'Substituição U', query: 'integral de sen(x)/cos(x)^2 dx' },
  { id: 11, type: 'Substituição U', query: 'integral de (3x^2 + 2) * (x^3 + 2x)^5 dx' },
  { id: 12, type: 'Substituição U', query: 'integral de e^(tan(x)) * sec(x)^2 dx' },
  { id: 13, type: 'Substituição U', query: 'integral de cos(x) * e^(sen(x)) dx' },
  { id: 14, type: 'Substituição U', query: 'integral de x^3 * cos(x^4) dx' },
  { id: 15, type: 'Substituição U', query: 'integral de sen(sqrt(x))/sqrt(x) dx' },
  { id: 16, type: 'Substituição U', query: 'integral de 1 / (x * ln(x)) dx' },
  { id: 17, type: 'Substituição U', query: 'integral de e^(2x) * (e^(2x) + 3)^3 dx' },
  { id: 18, type: 'Substituição U', query: 'integral de sec(2x)^2 dx' },
  { id: 19, type: 'Substituição U', query: 'integral de x^2 / (x^3 - 8) dx' },
  { id: 20, type: 'Substituição U', query: 'integral de cos(3x) dx' },
  { id: 21, type: 'Substituição U', query: 'integral de sen(5x) dx' },
  { id: 22, type: 'Substituição U', query: 'integral de e^(-4x) dx' },
  { id: 23, type: 'Substituição U', query: 'integral de (2x + 1) / (x^2 + x - 3) dx' },
  { id: 24, type: 'Substituição U', query: 'integral de x * raiz(x - 1) dx' },
  { id: 25, type: 'Substituição U', query: 'integral de sen(2x) * cos(2x) dx' },
  { id: 26, type: 'Substituição U', query: 'integral de tg(x) dx' },
  { id: 27, type: 'Substituição U', query: 'integral de cotg(x) dx' },
  { id: 28, type: 'Substituição U', query: 'integral de sec(x)^2 / tan(x)^3 dx' },
  { id: 29, type: 'Substituição U', query: 'integral de cos(x)/sen(x)^5 dx' },
  { id: 30, type: 'Substituição U', query: 'integral de x^4 * (2x^5 - 1)^7 dx' },
  { id: 31, type: 'Substituição U', query: 'integral de sen(ln(x))/x dx' },
  { id: 32, type: 'Substituição U', query: 'integral de e^(1/x)/x^2 dx' },
  { id: 33, type: 'Substituição U', query: 'integral de sec(x) * tan(x) dx' },
  { id: 34, type: 'Substituição U', query: 'integral de cosec(x)^2 * cotg(x) dx' },
  { id: 35, type: 'Substituição U', query: 'integral de (x+1)/(x^2 + 2x + 5) dx' },

  // Integração por Partes (Integration by Parts) - 35 casos
  { id: 36, type: 'Partes', query: 'integral de x * e^x dx' },
  { id: 37, type: 'Partes', query: 'integral de x^2 * ln(x) dx' },
  { id: 38, type: 'Partes', query: 'integral de x * cos(x) dx' },
  { id: 39, type: 'Partes', query: 'integral de x * sen(x) dx' },
  { id: 40, type: 'Partes', query: 'integral de ln(x)^2 dx' },
  { id: 41, type: 'Partes', query: 'integral de e^x * cos(x) dx' },
  { id: 42, type: 'Partes', query: 'integral de e^x * sen(x) dx' },
  { id: 43, type: 'Partes', query: 'integral de arctan(x) dx' },
  { id: 44, type: 'Partes', query: 'integral de arcsen(x) dx' },
  { id: 45, type: 'Partes', query: 'integral de x^2 * e^x dx' },
  { id: 46, type: 'Partes', query: 'integral de x * ln(x) dx' },
  { id: 47, type: 'Partes', query: 'integral de x * sec(x)^2 dx' },
  { id: 48, type: 'Partes', query: 'integral de ln(2x) dx' },
  { id: 49, type: 'Partes', query: 'integral de x^3 * e^(x^2) dx' },
  { id: 50, type: 'Partes', query: 'integral de x^2 * cos(x) dx' },
  { id: 51, type: 'Partes', query: 'integral de x^2 * sen(x) dx' },
  { id: 52, type: 'Partes', query: 'integral de e^(2x) * cos(3x) dx' },
  { id: 53, type: 'Partes', query: 'integral de e^(3x) * sen(2x) dx' },
  { id: 54, type: 'Partes', query: 'integral de x * arctan(x) dx' },
  { id: 55, type: 'Partes', query: 'integral de x * arcsin(x) dx' },
  { id: 56, type: 'Partes', query: 'integral de arccos(x) dx' },
  { id: 57, type: 'Partes', query: 'integral de x * arccos(x) dx' },
  { id: 58, type: 'Partes', query: 'integral de x^2 * arctan(x) dx' },
  { id: 59, type: 'Partes', query: 'integral de x^3 * ln(x) dx' },
  { id: 60, type: 'Partes', query: 'integral de ln(x)/x^2 dx' },
  { id: 61, type: 'Partes', query: 'integral de ln(x)/x^3 dx' },
  { id: 62, type: 'Partes', query: 'integral de x * e^(-x) dx' },
  { id: 63, type: 'Partes', query: 'integral de x^2 * e^(-x) dx' },
  { id: 64, type: 'Partes', query: 'integral de x * sen(3x) dx' },
  { id: 65, type: 'Partes', query: 'integral de x * cos(2x) dx' },
  { id: 66, type: 'Partes', query: 'integral de x * sec(x) * tan(x) dx' },
  { id: 67, type: 'Partes', query: 'integral de e^(-x) * sen(x) dx' },
  { id: 68, type: 'Partes', query: 'integral de e^(-x) * cos(x) dx' },
  { id: 69, type: 'Partes', query: 'integral de x * cosec(x)^2 dx' },
  { id: 70, type: 'Partes', query: 'integral de ln(x + 1) dx' },

  // Frações Parciais (Partial Fractions) - 30 casos
  { id: 71, type: 'Frações Parciais', query: 'integral de 1 / (x^2 - 1) dx' },
  { id: 72, type: 'Frações Parciais', query: 'integral de 1 / (x^2 - 3x + 2) dx' },
  { id: 73, type: 'Frações Parciais', query: 'integral de (2x + 3) / (x^2 - 9) dx' },
  { id: 74, type: 'Frações Parciais', query: 'integral de x / (x^2 - 4) dx' },
  { id: 75, type: 'Frações Parciais', query: 'integral de 1 / (x^2 + 3x + 2) dx' },
  { id: 76, type: 'Frações Parciais', query: 'integral de (3x + 5) / (x^2 - 1) dx' },
  { id: 77, type: 'Frações Parciais', query: 'integral de 1 / (x^2 - 4) dx' },
  { id: 78, type: 'Frações Parciais', query: 'integral de 1 / (x^2 - 5x + 6) dx' },
  { id: 79, type: 'Frações Parciais', query: 'integral de (x - 3) / (x^2 - 1) dx' },
  { id: 80, type: 'Frações Parciais', query: 'integral de 1 / (x^2 + 5x + 6) dx' },
  { id: 81, type: 'Frações Parciais', query: 'integral de (2x + 1) / (x^2 - 5x + 4) dx' },
  { id: 82, type: 'Frações Parciais', query: 'integral de (x + 2) / (x^2 - 2x - 3) dx' },
  { id: 83, type: 'Frações Parciais', query: 'integral de 1 / (x^2 - 9) dx' },
  { id: 84, type: 'Frações Parciais', query: 'integral de (3x - 1) / (x^2 - 4) dx' },
  { id: 85, type: 'Frações Parciais', query: 'integral de x / (x^2 - 1) dx' },
  { id: 86, type: 'Frações Parciais', query: 'integral de 1 / (x^2 - 16) dx' },
  { id: 87, type: 'Frações Parciais', query: 'integral de (x + 5) / (x^2 - x - 2) dx' },
  { id: 88, type: 'Frações Parciais', query: 'integral de (2x - 3) / (x^2 + x - 2) dx' },
  { id: 89, type: 'Frações Parciais', query: 'integral de 1 / (x^2 - 25) dx' },
  { id: 90, type: 'Frações Parciais', query: 'integral de (x - 1) / (x^2 - 9) dx' },
  { id: 91, type: 'Frações Parciais', query: 'integral de (5x - 2) / (x^2 - 4) dx' },
  { id: 92, type: 'Frações Parciais', query: 'integral de 1 / (x^2 + x - 6) dx' },
  { id: 93, type: 'Frações Parciais', query: 'integral de (x + 3) / (x^2 - 5x + 6) dx' },
  { id: 94, type: 'Frações Parciais', query: 'integral de (3x + 1) / (x^2 - 4) dx' },
  { id: 95, type: 'Frações Parciais', query: 'integral de 1 / (x^2 - 36) dx' },
  { id: 96, type: 'Frações Parciais', query: 'integral de (2x + 5) / (x^2 - 1) dx' },
  { id: 97, type: 'Frações Parciais', query: 'integral de x / (x^2 - 16) dx' },
  { id: 98, type: 'Frações Parciais', query: 'integral de 1 / (x^2 - 7x + 12) dx' },
  { id: 99, type: 'Frações Parciais', query: 'integral de (x - 2) / (x^2 - 1) dx' },
  { id: 100, type: 'Frações Parciais', query: 'integral de (3x + 2) / (x^2 - 4) dx' }
];

// Gerador procedural de 400 testes adicionais
let currentId = 101;

// 1. Polinômios (975 testes)
for (let i = 1; i <= 975; i++) {
  const c1 = Math.floor(Math.random() * 10) + 1;
  const c2 = Math.floor(Math.random() * 10) + 1;
  const p1 = Math.floor(Math.random() * 5) + 2;
  const p2 = Math.floor(Math.random() * 5) + 2;
  testCases.push({ id: currentId++, type: 'Polinômios (Procedural)', query: `integral de ${c1}x^${p1} + ${c2}x^${p2} dx` });
}

// 2. Trigonométricas (975 testes)
for (let i = 1; i <= 975; i++) {
  const c1 = Math.floor(Math.random() * 5) + 2;
  const c2 = Math.floor(Math.random() * 5) + 2;
  const func = i % 2 === 0 ? 'sen' : 'cos';
  testCases.push({ id: currentId++, type: 'Trigonométricas (Procedural)', query: `integral de ${c1}*${func}(${c2}x) dx` });
}

// 3. Exponenciais / Logarítmicas (975 testes)
for (let i = 1; i <= 975; i++) {
  const c1 = Math.floor(Math.random() * 5) + 2;
  const c2 = Math.floor(Math.random() * 5) + 2;
  if (i % 2 === 0) {
    testCases.push({ id: currentId++, type: 'Exponenciais (Procedural)', query: `integral de ${c1}*e^(${c2}x) dx` });
  } else {
    testCases.push({ id: currentId++, type: 'Logarítmicas (Procedural)', query: `integral de ${c1}*ln(${c2}x) dx` });
  }
}

// 4. Integrais com divisão e potências (975 testes)
for (let i = 1; i <= 975; i++) {
  const c1 = Math.floor(Math.random() * 10) + 1;
  const p1 = Math.floor(Math.random() * 4) + 1;
  if (p1 === 1) {
    testCases.push({ id: currentId++, type: 'Divisão (Procedural)', query: `integral de ${c1}/x dx` });
  } else {
    testCases.push({ id: currentId++, type: 'Potência Negativa (Procedural)', query: `integral de ${c1}/x^${p1} dx` });
  }
}

console.log(`=== INICIANDO TESTE DE ${testCases.length} INTEGRAIS COMPLEXAS ===\n`);

let successCount = 0;
let failCount = 0;
const results = [];

for (const tc of testCases) {
  try {
    const res = solveIntegral(tc.query);
    if (res.error) {
      console.log(`[FALHA] ID ${tc.id} (${tc.type}): "${tc.query}" - Erro: ${res.error}`);
      failCount++;
      results.push({ id: tc.id, type: tc.type, query: tc.query, status: 'ERRO', details: res.error });
    } else {
      // Definir ponto de teste seguro para evitar divisões por zero ou valores imaginários
      let testX = 2;
      const lowerQuery = tc.query.toLowerCase();
      
      if (lowerQuery.includes('arcsin') || lowerQuery.includes('arcsen') || 
          lowerQuery.includes('arccos') || lowerQuery.includes('asin') || 
          lowerQuery.includes('acos')) {
        testX = 0.5; // arcos de sin e cos exigem |x| <= 1
      } else if (lowerQuery.includes('cosec') || lowerQuery.includes('cotg') ||
                 lowerQuery.includes('sec') || lowerQuery.includes('tan') ||
                 lowerQuery.includes('tg') || lowerQuery.includes('arctan') ||
                 lowerQuery.includes('arctg') || lowerQuery.includes('atan')) {
        testX = 0.5; // Trigonométricas e arctan funcionam bem em 0.5
      } else if (lowerQuery.includes('raiz') || lowerQuery.includes('sqrt')) {
        // Se for integral de raiz(x - 1), x = 0.5 gera raiz de número negativo. Usar 2.
        testX = 2;
      } else if (lowerQuery.includes('ln') || lowerQuery.includes('log')) {
        testX = 2; // ln(2) está bem definido
      } else if (tc.type === 'Frações Parciais') {
        testX = 5; // Evita assíntotas verticais comuns em x=1, x=2, x=3, x=4
      }
      
      let evalVal;
      let evalStatus = 'OK';
      try {
        evalVal = res.evaluate(testX);
        if (isNaN(evalVal) || evalVal === null) {
          evalStatus = 'NaN/Null';
        }
      } catch (e) {
        evalStatus = `Erro na avaliação: ${e.message}`;
      }

      console.log(`[SUCESSO] ID ${tc.id} (${tc.type}): "${tc.query}"`);
      console.log(`   - Fórmula LaTeX: ${res.latexFormula}`);
      console.log(`   - Resultado LaTeX: ${res.latexResult}`);
      console.log(`   - Avaliação (x=${testX}): ${evalVal} (Status: ${evalStatus})`);
      console.log(`   - Etapas do Tutor: ${res.tutorSteps?.length || 0} etapas encontradas.`);
      
      if (evalStatus === 'OK') {
        successCount++;
        results.push({
          id: tc.id,
          type: tc.type,
          query: tc.query,
          status: 'SUCESSO',
          latexFormula: res.latexFormula,
          latexResult: res.latexResult,
          evalVal,
          tutorStepsCount: res.tutorSteps?.length || 0
        });
      } else {
        failCount++;
        results.push({ id: tc.id, type: tc.type, query: tc.query, status: 'ERRO_AVALIAÇÃO', details: evalStatus });
      }
    }
  } catch (err) {
    console.log(`[CRASH] ID ${tc.id} (${tc.type}): "${tc.query}" - Crash: ${err.message}`);
    failCount++;
    results.push({ id: tc.id, type: tc.type, query: tc.query, status: 'CRASH', details: err.message });
  }
}

console.log(`\n=== RESUMO DOS TESTES ===`);
console.log(`Total testados: ${testCases.length}`);
console.log(`Sucesso: ${successCount}`);
console.log(`Falhas: ${failCount}`);

if (failCount === 0) {
  console.log(`\n✅ Todos os ${testCases.length} testes matemáticos passaram sem erros sintáticos ou de compilação!`);
} else {
  console.log('\n❌ Ocorreram falhas durante os testes.');
}
