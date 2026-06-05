import fs from 'fs';
import { pathToFileURL } from 'url';

const solverCode = fs.readFileSync('./src/mathSolver.js', 'utf8');

// Substituir o bloco catch de solveIntegral para que ele imprima o erro e o stack trace no console
const instrumentedCode = solverCode.replace(
  /\} catch \(error\) \{\s*\/\/ Se falhar na compilação matemática, retorna um erro amigável\s*return \{\s*success: false,\s*error: 'Não consegui compreender a expressão matemática informada\./g,
  '} catch (error) { console.error("ERRO INTERNO DO SOLVER DETECTADO:", error); return { success: false, error: "Erro: " + error.message'
);

fs.writeFileSync('./debug_solver.js', instrumentedCode, 'utf8');

console.log('Arquivo debug_solver.js gerado. Executando teste...');

const debugSolver = await import(pathToFileURL('./debug_solver.js').href);

const testQueries = [
  'integral de x * ln(x) dx',
  'integral de arccos(x) dx',
  'integral de cotg(x) dx',
  'integral de ln(x + 1) dx'
];

testQueries.forEach(q => {
  console.log(`\n--- Testando query: "${q}" ---`);
  const res = debugSolver.solveIntegral(q);
  console.log('Resultado:', res.success !== false ? 'OK' : 'Erro');
});

// Limpeza
fs.unlinkSync('./debug_solver.js');
