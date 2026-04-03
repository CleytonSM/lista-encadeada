# Playlist Manager - Linked List (React + Vite + Tailwind CSS)

Uma aplicação pedagógica projetada para ilustrar e demonstrar na prática o funcionamento de uma **Lista Encadeada Simples (Linked List)** combinando os conceitos puros de programação com uma interface rica em React.

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 18+)
- Gerenciador de pacotes NPM (incluso no Node)

### Passos de Instalação

```bash
# Se o projeto já não possuir dependências instaladas, rode:
npm install

# Para rodar localmente no modo desenvolvimento:
npm run dev
```

Acesso a interface através da URL gerada pelo Vite no terminal (ex: `http://localhost:5173`).

## 🧠 Arquitetura base

O projeto possui uma clara separação em camadas para fins didáticos:

- **`src/lib/LinkedList.js`**: Implementação pura da Lista Encadeada focada unicamente na manipulação algorítmica de ponteiros (`node.next`); independente do React.
- **`src/hooks/usePlaylist.js`**: Camada conector e reativa. Cria e mantém a instância da referida `LinkedList` sincronizando as mudanças de estado via `toArray()` com a engine React e `localStorage`.
- **`src/components/`**: Arquivos da Interface Visual construídas com Tailwind focando na reatividade.
- **`src/data/mockSongs.js`**: Array local com músicas para carga inicial populando os "nós funcionais". 

## 🛠️ O que pode ser testado nas Listas Encadeadas?
- **Head & Tail Tracking**: Inserções realizadas em início (prepend), final (append) e índices internos alteram dinamicamente a cadeia dos elementos.
- **Reposição Dinâmica (Move)**: A feature simula a desconexão de um nó e relink entre o `previous` -> `next` em tempo real.
- As indicações visuais da playlist foram criadas visando deixar transparente na UI o tracking da música sendo executada na head ou tail encadeada até apontar `null`.
