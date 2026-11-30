// Projeto 1 · push, unshift, pop, shift e length (capítulo 00:19:51 do vídeo)
// Rode com: npx tsx 12-arrays-video/exerciseShoppingList/index.ts
// Explicação passo a passo: ../resumo.md
import ListaDeCompras from "./ListaDeCompras";

let lista: ListaDeCompras = new ListaDeCompras();

lista.adicionarNoFim("arroz");      // como push
lista.adicionarNoFim("feijão");
lista.adicionarNoFim("café");
lista.adicionarNoInicio("leite");   // como unshift

console.log("Lista montada:");
console.log(lista.listagem());
console.log(`Quantidade: ${lista.getQuantidade()}`);   // como length

console.log(`\nSaiu do fim: ${lista.removerDoFim()}`);       // como pop
console.log(`Saiu do início: ${lista.removerDoInicio()}`);   // como shift
console.log(lista.listagem());

// Esvaziando para testar o caso especial (lista vazia)
lista.removerDoFim();
lista.removerDoFim();
console.log(`Remover de lista vazia devolve: "${lista.removerDoFim()}"`);
console.log(lista.listagem());

// ---------------------------------------------------------------------
// FORA DA MATÉRIA (só para comparar com o vídeo):
// os métodos prontos fazem o mesmo trabalho que os nossos métodos.
// ---------------------------------------------------------------------
let pronta: string[] = ["arroz", "feijão", "café"];
pronta.unshift("leite");
console.log(`\n[pronto] depois do unshift: ${pronta}`);
console.log(`[pronto] pop devolveu: ${pronta.pop()}`);
console.log(`[pronto] shift devolveu: ${pronta.shift()}`);
console.log(`[pronto] sobrou: ${pronta} (length = ${pronta.length})`);
