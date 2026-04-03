# Relatório Técnico: Implementação do Playlist Manager

## 1. Como a playlist foi representada internamente (vetor ou lista encadeada)?
A playlist foi representada internamente através de uma **Lista Encadeada Simples (Linked List)** construída puramente do zero. 

A estrutura de dados real que sustenta a aplicação reside na classe `LinkedList` (dentro de `src/lib/LinkedList.js`). Nela, cada música adicionada é encapsulada em um objeto `Node`. Diferente de um vetor (array) onde os itens ficam em espaços contíguos alocados de memória através de índices, na nossa lista cada música possui internamente a estrutura:
* `data`: guarda todos os status e metadados da faixa musical atual.
* `next`: atua como o ponteiro matemático e computacional, segurando literalmente a referência para o próximo `Node` da fila de reprodução (ou apontando para `null` caso seja a cauda da lista).

*Observação técnica: Enquanto o React e as views (UI) consumiam um vetor derivado gerado em tempo linear através do método `toArray()` apenas para conseguirem renderizar seus estados de forma reativa localmente, todas as mutações e a "Fonte Verdadeira dos Dados" (Source of Truth) são estritamente regidas pelas lógicas de manipulação da Lista Encadeada instanciada via hook.*

## 2. Quais operações da lista foram implementadas?
A classe pura em JavaScipt implementou de forma rigorosa as seguintes manipulações de ponteiros e travessias:

* **`append(song)`**: Insere uma nova música como término da fila (Tail). Percorre em `O(n)` e conecta o último `node.next` à nova música. *(Comentário: Poderia ter tido performance O(1) se estivéssemos utilizando controle de tail pointer explícito global).*
* **`prepend(song)`**: Adição ultrarrápida `O(1)` empurrando todo o histórico musical realocando o Head e empurrando o resto da fila no novo `next`.
* **`insertAt(index, song)`**: Realoca a faixa inserindo em posições específicas. Conecta o `next` do `previous` na nova música e da nova música ao `current`.
* **`removeAt(index)`**: Remove isolando o nó destino, apenas atualizando o `previous.next` apontando por cima do expulgo para o `current.next`.
* **`removeByTitle(title)`**: Travessia de critério avaliativo (Busca O(n)), que interrompe em caso de igualdade de título para a limpeza de nó.
* **`search(query)`**: Varredura linear comparativa que retorna um nó de referência na lista ao achar metadados.
* **`moveTo(fromIndex, toIndex)`**: Considerada a operação magna que isola o ponteiro da lista e resgata-o no mesmo pulso, alterando de modo intrínseco as posições da reprodução simulando "Drag & Drop".
* **`size` (getter)**, **`toArray`** e **`fromArray`**: Utilitários auxiliares de tradução algorítmica.

## 3. Quais dificuldades foram encontradas?
Do ponto de vista sistêmico as maiores dificuldades/pontos sensíveis na união deste ecossistema (Estrutura de dados pura vs. Front-end Moderno React) foram:

1. **Evitar dessincronização da Source of Truth**: Diferente do estado livre com arrays mapeados que lidamos facilmente criando cópias via `[...array]`, com Listas Encadeadas puras manter o React reagindo de modo reativo envolveu expor na camada do `usePlaylist.js` o Hook `useRef(new LinkedList())` combinando o disparo das atualizações. Tentar modificar ponteiros como se mexêssemos em estados do React geraria referências circulares em memória que destruiriam qualquer reatividade. Tivemos que centralizar tudo ativando o callback interno `syncState()` como trigger isolado a cada ponteiro desconectado.
2. **Cálculos delicados de Moving (Realocação via drag and drop)**: Garantir a remoção segura do ponteiro e não perder a referência isolada durante um "Swap/Move", em especial prever anomalias como *Memory leak em Head e reavaliação dos Nulls em caudas da Playlist*, mantendo tudo em um ecossistema com zero reindexação nativa.

## 4. Quais são as vantagens e limitações da estrutura escolhida?

### Vantagens (Por que usar Lista Encadeada)
* **Alta dinamicidade nas alocações de borda (Head)**: Despachar a execução atual e puxar o head do playlist (tocar uma música ou prepends) são infinitamente rápidos do ponto de vista de bits e bytes; um Array/Vetor necessitaria obrigatoriamente fazer um *shift* recriando os índices numéricos alocando a memória um-a-um à frente por toda a estrutura da RAM, na Lista Encadeada alteramos em `O(1)` apenas quem segura os ombros de quem (trocando apenas 1 ponteiro de nó).
* Facilidade para construir e particionar referências longas e complexas de listas estendíveis e infinitas sem sofrer os estigmas do limite estático de capacidade máxima inicial em vetores primitivos alocados fisicamente.

### Limitações
* **Custos pesados para consultas aleatórias em saltos**: Como listas encadeadas não possuem indexação contígua (como um `playlist[42]`), querer descobrir ou tocar de supetão a quadragésima terceira faixa é custoso pelo fato de obrigar a travessia pular passo a passo pulando "de ombro a ombro" até a meta `(O(n))`. Vetores resolvem acesso direto localizando via cálculos baseados em memória instantâneos em `O(1)`.
* **Sem acesso retrospecto com Lista Simples**: Em nosso escopo de lista encadeada (apontamentos Single/Forward) foi implementado o `next` puro. Num cenário cotidiano, onde faríamos o usuário clicar em *"Voltar para música anterior"*, seria dificílimo rastrear retroativamente, tornando a recomendação da estrutura **Double Linked List** (com o ponteiro `prev`) muito superior e muito mais utilizada nos players e aplicativos reais. A lista encadeada simples foca majoritariamente em reproduções "One Way".
