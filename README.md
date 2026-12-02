# Fundamentos de Programação

Resoluções das atividades da disciplina de Fundamentos de Programação do curso de Tecnologia em Sistemas para Internet (TSI) da UTFPR, feitas em TypeScript.

## Como rodar um exercício

Na primeira vez, instale as dependências:

```bash
npm install
```

Depois, rode o arquivo do exercício:

```bash
npx tsx 02-lista1-calculos/exerciseDropper.ts
```

Nos exercícios de orientação a objetos, rode o `index.ts` da pasta:

```bash
npx tsx 06-poo-lista/exerciseProductLabel/index.ts
```

## Pastas

Pastas com **número** são as listas da aula, na ordem em que foram passadas. Pastas com **letra** são extras (simulados de prova e estudos por conta própria).

| Pasta | Conteúdo |
| --- | --- |
| `01-introducao` | Primeiros exemplos (`adicao.ts`, `Greet.ts`) |
| `02-lista1-calculos` | Lista 1 de exercícios: cálculos com entrada do teclado |
| `03-lista2-calculos` | Lista 2 de exercícios e o estudo dos métodos `Math` |
| `05-poo-exemplos` | Exemplos de aula de POO: as versões da classe `Produto` e o `Dosador` |
| `06-poo-lista` | Lista de exercícios de POO e as respostas de conceitos (`conceitos.md`) |
| `07-if-else` | Lista D2: expressões booleanas e `if-else` |
| `08-estruturas-condicionais` | Lista D4: estruturas condicionais (`if-else` e `switch-case`) |
| `09-estruturas-repeticao` | Lista E2: estruturas de repetição (classe `PainelContador`) |
| `10-estruturas-repeticao` | Lista E4: estruturas de repetição 2 (classe `InteiroMatematico`) |
| `11-matrizes-unidimensionais-1` | Lista Matrizes Unidimensionais (1): `InteiroMatematico` com arrays, e a aula de matrizes (`aula-matrizes.md`) |
| `12-matrizes-unidimensionais-2` | Lista Matrizes Unidimensionais (2): números aleatórios, Jardim de Infância, Carros Superesportivos e a pergunta teórica |
| `13-matrizes-bidimensionais` | Lista Matrizes Bidimensionais (classe `MatrizAleatoria`) |
| `A-simulado-1` | Simulado de prova 1 (`duziaOvos.ts`) |
| `B-simulado-2` | Simulado de prova 2: Imposto de Renda, romanos até 100 e tempo de um evento |

(O número 04 ficou vago: era o simulado 1, que virou `A-simulado-1`.)

Cada pasta de lista tem um `lista-exercicios.md` com os enunciados transcritos do PDF, um índice e, em cada exercício, o objetivo, os conceitos, as entradas e saídas e perguntas para guiar a resolução (sem a resposta). A partir da `07-if-else`, o `lista-exercicios.md` é só a transcrição fiel do PDF, sem contexto extra. Nas pastas 09, 10 e B, o contexto de estudo fica separado, em `resumo.md`.

## Como adicionar um exercício novo

- Exercícios de um arquivo só ficam direto na pasta da lista, com nome em camelCase (ex.: `mediaPonderada.ts`).
- Cada exercício com classes fica numa pasta própria `exerciseNomeEmIngles/` (ex.: `exerciseProductLabel/`), com o `index.ts` e um arquivo por classe (ex.: `Produto.ts`).
- Uma lista nova ganha uma pasta nova com o próximo número (ex.: `14-...`). Um extra (simulado, vídeo) ganha a próxima letra (ex.: `C-...`).
- Exercícios que ainda não foram resolvidos já têm a pasta criada, com um `index.ts` que só aponta para o enunciado. É só começar a escrever ali.
