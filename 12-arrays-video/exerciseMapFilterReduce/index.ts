// Projeto 2 · map, filter e reduce (capítulo 00:35:59 do vídeo)
// Rode com: npx tsx 12-arrays-video/exerciseMapFilterReduce/index.ts
// Explicação passo a passo: ../resumo.md
import Precos from "./Precos";

let carrinho: Precos = new Precos([12.5, 80, 7, 150, 45.9]);

console.log(`Preços:              ${carrinho.getValores()}`);
console.log(`Com 10% de desconto: ${carrinho.comDesconto(10)}`);   // "map"
console.log(`Acima de R$ 40:      ${carrinho.acimaDe(40)}`);       // "filter"
console.log(`Ninguém acima de 999: [${carrinho.acimaDe(999)}]`);   // [] vazio
console.log(`Total:               ${carrinho.total()}`);           // "reduce"
console.log(`Maior:               ${carrinho.maior()}`);           // "reduce"
console.log(`Acima de R$ 40 com 10% de desconto, total: ` +
  `${carrinho.totalComDescontoAcimaDe(40, 10).toFixed(2)}`);

// A original não mudou (os métodos RETORNAM matriz nova, não alteram):
console.log(`Preços depois de tudo: ${carrinho.getValores()}`);

// ---------------------------------------------------------------------
// FORA DA MATÉRIA (só para comparar com o vídeo):
// a mesma coisa com os métodos prontos e funções flecha (p => ...).
// "p => p * 0.9" é uma função sem nome, passada como parâmetro: para cada
// elemento p, o método chama essa função. É o corpo do nosso for.
// ---------------------------------------------------------------------
let v: number[] = carrinho.getValores();
console.log(`\n[pronto] map:    ${v.map(p => p - p * 10 / 100)}`);
console.log(`[pronto] filter: ${v.filter(p => p > 40)}`);
console.log(`[pronto] reduce: ${v.reduce((soma, p) => soma + p, 0)}`);
console.log(`[pronto] tudo:   ${v.filter(p => p > 40)
  .map(p => p - p * 10 / 100)
  .reduce((soma, p) => soma + p, 0).toFixed(2)}`);
