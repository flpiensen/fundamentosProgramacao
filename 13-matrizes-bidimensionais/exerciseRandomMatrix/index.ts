import MatrizAleatoria from "./MatrizAleatoria";

let matriz: MatrizAleatoria = new MatrizAleatoria(3, 3);
let outraMatriz: MatrizAleatoria = new MatrizAleatoria(3, 3);

console.log(matriz.getMatriz());
console.log("\n");
console.log(outraMatriz.getMatriz());
console.log("\n");

console.log(matriz.somaCom(outraMatriz));
