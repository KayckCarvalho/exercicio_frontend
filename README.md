# Lista de tarefas

Aplicação em React para organizar tarefas e acompanhar o que ainda falta fazer. Os dados ficam no navegador e continuam disponíveis quando a página é recarregada.

## Como experimentar

Com Node.js 22.12 ou superior da série 22 e npm instalados, execute no terminal

```sh
git clone https://github.com/KayckCarvalho/exercicio_frontend.git
cd exercicio_frontend
npm install
npm run dev
```

Abra o endereço exibido pelo Vite. Crie duas tarefas, conclua uma e selecione o filtro de tarefas ativas. Recarregue a página e volte à lista completa para conferir se as duas tarefas e seus estados foram preservados. Experimente também alternar o tema e remover uma tarefa.

## Como funciona

- [App.jsx](src/App.jsx) controla o estado da lista e calcula quais itens aparecem para cada filtro.
- Os [componentes](src/components) separam formulário, filtros, cabeçalho e itens da lista.
- O ThemeProvider do styled-components aplica os [temas claro e escuro](src/styles/themes.js).
- A lista é salva no localStorage com a chave `lista-tarefas-react`. Não há sincronização entre dispositivos. Limpar os dados do site apaga as tarefas salvas.

## Build local

Execute `npm run build` e depois `npm run preview` para conferir a versão de produção.
