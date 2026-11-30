# 12 · Arrays do vídeo, só com a matéria do professor

Vídeo: **"Como Usar Array no TypeScript — Guia Prático e Completo"**, canal *Desvendando o Código* (live de 23/10/2025): https://www.youtube.com/watch?v=4CF_dt5S0rQ

> Não consegui assistir nem ler a transcrição do vídeo. O que está aqui saiu do título, da descrição e dos capítulos publicados no YouTube. Se alguma coisa do vídeo ficou de fora, é só dizer.

## O que o vídeo cobre (pelos capítulos)

| Tempo | Capítulo | Onde está aqui |
|---|---|---|
| 06:53 | Estrutura do array | aula de matrizes (`aula-matrizes.md`, seções 1 a 3) |
| 11:40 | Arrays tipados (`string[]`, `number[]`) | os três projetos |
| 19:51 | `push`, `unshift`, `pop`, `shift`, `length` | **Projeto 1** `exerciseShoppingList` |
| 35:59 | `map`, `filter`, `reduce` | **Projeto 2** `exerciseMapFilterReduce` |
| 49:07 | Ranking de alunos com `interface` | **Projeto 3** `exerciseStudentRanking` |

## O que é da matéria e o que fica fora

**Da matéria** (o professor já ensinou ou já usou nas resoluções dele): classes, atributos privados, construtor, getters, `if-else`, `switch-case`, `for`, `for...of`, `while`, `number[]`, `string[]`, matriz de objetos (`Livro[]`), `push`, `length`, `toFixed`, template string, retorno `[]` como erro.

**Fora da matéria** (aparece só nas partes marcadas `FORA DA MATÉRIA` nos `index.ts`, para comparar):

| Coisa do vídeo | Por que fica fora | O que usamos no lugar |
|---|---|---|
| `unshift`, `pop`, `shift` | métodos prontos não vistos em aula | feitos na mão com `for...of` + `push` |
| `map`, `filter`, `reduce` | precisam de **função flecha** (`p => p * 2`), que não foi ensinada | padrões "construir matriz nova" e "acumulador" com `for` |
| `interface` | não foi ensinada | **classe** `Aluno` (faz o mesmo e ainda calcula a própria média) |
| `sort((a, b) => ...)` | método pronto + função flecha | ordenação por seleção feita com `while` + `for...of` |

**Conclusão:** dá para fazer **tudo** o que o vídeo faz. Os métodos prontos só escrevem menos; por dentro, eles fazem os mesmos laços que você já sabe escrever.

## Como rodar

```bash
npx tsx 12-arrays-video/exerciseShoppingList/index.ts
npx tsx 12-arrays-video/exerciseMapFilterReduce/index.ts
npx tsx 12-arrays-video/exerciseStudentRanking/index.ts
```

---

## Projeto 1 · Lista de compras (`push`, `unshift`, `pop`, `shift`, `length`)

Classe `ListaDeCompras` com um atributo `itens: string[]`.

1. **Construtor cria `[]`.** Atributo declarado não é atributo criado: sem isso o primeiro `push` quebra.
2. **`adicionarNoFim` = `push`.** Já é da matéria (o professor usa em `getDivisores`).
3. **`adicionarNoInicio` = `unshift`.** O índice 0 já está ocupado, então criamos uma matriz nova `[item]` e copiamos os antigos depois dele. No fim, `this.itens = nova`.
4. **`removerDoFim` = `pop`.** Copiamos todos menos o último. Um contador `posicao` diz em que volta estamos: quando `posicao` chega no `length`, é o último, e ele vai para `removido` em vez de ir para a nova lista.
5. **`removerDoInicio` = `shift`.** Mesma ideia, mas quem sai é a posição 1. Repare: todos os outros mudam de índice. É por isso que `shift`/`unshift` custam mais para o computador do que `push`/`pop`.
6. **Lista vazia devolve `""`.** Caso especial tratado primeiro, como o professor faz com `[]` no Fibonacci.

**Por que `for...of` com contador, e não `this.itens[i]`?** O `tsconfig.json` do repositório liga `noUncheckedIndexedAccess`. Com ele, `this.itens[i]` tem tipo `string | undefined` (o índice pode não existir) e o VS Code reclama ao fazer `push` numa `string[]`. O `for...of` entrega sempre uma `string` de verdade, então o código fica correto sem truques.

## Projeto 2 · Preços (`map`, `filter`, `reduce`)

Classe `Precos` com `valores: number[]`. Cada método do vídeo vira um padrão da aula de matrizes:

| Vídeo | Nosso método | Padrão | Tamanho do resultado |
|---|---|---|---|
| `map` | `comDesconto(percentual)` | construir matriz nova, transformando | igual ao original |
| `filter` | `acimaDe(limite)` | construir matriz nova, com `if` | igual ou menor (pode ser `[]`) |
| `reduce` | `total()` e `maior()` | acumulador | um valor só |

- **Por que devolver matriz nova?** O verbo é "retornar", não "alterar". O `index.ts` mostra no fim que `getValores()` continua igual.
- **Por que `maior()` não começa em 0?** Se todos fossem negativos, o 0 "ganharia" sem estar na lista. A variável `primeiro` faz o acumulador começar no primeiro elemento.
- **Encadeando (`totalComDescontoAcimaDe`).** O vídeo faz `.filter().map().reduce()`. Nós fazemos o mesmo criando um `Precos` com o resultado de um método e chamando o próximo nele.
- **Sobre a função flecha.** Em `v.map(p => p * 0.9)`, o `p => p * 0.9` é uma função sem nome passada como parâmetro: o `map` chama ela para cada elemento. Ela é exatamente o "corpo do nosso `for`". Isso é o que ainda não foi ensinado.

## Projeto 3 · Ranking de alunos

Duas classes, uma responsabilidade cada:

- **`Aluno`**: nome e duas notas. Sabe calcular `getMedia()`, `isAprovado()` (média ≥ 6) e `getSituacao()`. No vídeo isso era uma `interface`; a classe faz o mesmo papel e ainda guarda comportamento.
- **`Turma`**: uma matriz `Aluno[]` com no máximo 10 (igual ao Jardim de Infância). Pergunta coisas aos alunos, não calcula por eles.

Métodos da `Turma` e o padrão de cada um:

| Método | Padrão |
|---|---|
| `adicionar` | `push`, com `if` para o limite (devolve `false` se cheia) |
| `mediaDaTurma` | acumulador (o `reduce` do vídeo), com cuidado para não dividir por zero |
| `aprovados` | matriz nova com `if` (o `filter` do vídeo) |
| `quantidadeDeReprovados` | contador |
| `mediaDe(nome)` | busca, com `return -1` **fora** do laço |
| `ranking` | ordenação por seleção (abaixo) |
| `listagemDoRanking` | acumulador de texto + `switch-case` para as medalhas |

### O ranking, passo a passo

O vídeo usa `sort((a, b) => b.media - a.media)`. Nós fazemos a **ordenação por seleção**:

1. `restantes` começa como **cópia** de `this.alunos`. Cópia porque vamos tirar alunos dela; se fosse a própria `this.alunos`, a turma perderia os alunos (matriz é referência, seção 7.3 da aula).
2. Enquanto `restantes.length > 0` (por isso `while`: não sabemos de antemão quantas voltas, a condição é "ainda tem gente"):
   - procura o de maior média nos restantes (mesma técnica do `maior()`);
   - `push` dele no `ordenados`;
   - monta uma `restantes` nova sem ele. Compara o **objeto** (`aluno == melhor`), não o nome, porque pode haver dois alunos com o mesmo nome; `jaTirei` garante que só um sai por volta.
3. Quando `restantes` fica vazia, `ordenados` é o ranking.

**Teste de mesa** com médias Ana 8,75 · Bruno 5,5 · Carla 9,75:

| Volta | restantes | melhor | ordenados |
|---|---|---|---|
| 1 | Ana, Bruno, Carla | Carla | Carla |
| 2 | Ana, Bruno | Ana | Carla, Ana |
| 3 | Bruno | Bruno | Carla, Ana, Bruno |
| fim | (vazia) | | |

**Pergunte-se:** com 10 alunos, quantas vezes o `for` de busca roda no total? (10 + 9 + ... + 1.) E com 1000? É por isso que existem ordenações mais rápidas, que você verá mais à frente no curso.

## Ideias para ir além (ainda dentro da matéria)

- Ler os alunos do teclado com `readline-sync` (já usado na lista 1).
- Um método `alunosAcimaDaMedia(): Aluno[]` (igual aos Carros Superesportivos, item c).
- Desempate: no ranking, se as médias forem iguais, quem tem a maior nota1 fica na frente (só muda o `if` da busca).
