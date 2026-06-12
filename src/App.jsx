import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import Header from './components/Header.jsx';
import FormularioTarefa from './components/FormularioTarefa.jsx';
import Filtros from './components/Filtros.jsx';
import TarefaItem from './components/TarefaItem.jsx';
import { GlobalStyle } from './styles/GlobalStyle.js';
import { darkTheme, lightTheme } from './styles/themes.js';
import { AppContainer, EmptyState, Footer, ListaTarefas, Painel } from './styles/components/Tarefa.styles.js';

const STORAGE_KEY = 'lista-tarefas-react';

const tarefasIniciais = [
  { id: crypto.randomUUID(), texto: 'Revisar componentes React', concluida: true },
  { id: crypto.randomUUID(), texto: 'Criar uma tarefa nova', concluida: false },
  { id: crypto.randomUUID(), texto: 'Testar filtro de concluídas', concluida: false },
];

function carregarTarefas() {
  const tarefasSalvas = localStorage.getItem(STORAGE_KEY);
  return tarefasSalvas ? JSON.parse(tarefasSalvas) : tarefasIniciais;
}

export default function App() {
  const [tarefas, setTarefas] = useState(carregarTarefas);
  const [filtro, setFiltro] = useState('todas');
  const [temaEscuro, setTemaEscuro] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
  }, [tarefas]);

  const tarefasFiltradas = useMemo(() => {
    if (filtro === 'ativas') {
      return tarefas.filter((tarefa) => !tarefa.concluida);
    }

    if (filtro === 'concluidas') {
      return tarefas.filter((tarefa) => tarefa.concluida);
    }

    return tarefas;
  }, [filtro, tarefas]);

  const totalAtivas = tarefas.filter((tarefa) => !tarefa.concluida).length;
  const totalConcluidas = tarefas.length - totalAtivas;

  function adicionarTarefa(texto) {
    const novaTarefa = {
      id: crypto.randomUUID(),
      texto,
      concluida: false,
    };

    setTarefas((tarefasAtuais) => [novaTarefa, ...tarefasAtuais]);
  }

  function alternarTarefa(id) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa,
      ),
    );
  }

  function removerTarefa(id) {
    setTarefas((tarefasAtuais) => tarefasAtuais.filter((tarefa) => tarefa.id !== id));
  }

  return (
    <ThemeProvider theme={temaEscuro ? darkTheme : lightTheme}>
      <GlobalStyle />
      <AppContainer>
        <Painel>
          <Header
            temaEscuro={temaEscuro}
            alternarTema={() => setTemaEscuro((temaAtual) => !temaAtual)}
            totalAtivas={totalAtivas}
          />

          <FormularioTarefa aoAdicionar={adicionarTarefa} />

          <Filtros filtroAtual={filtro} aoFiltrar={setFiltro} total={tarefas.length} />

          {tarefasFiltradas.length > 0 ? (
            <ListaTarefas>
              {tarefasFiltradas.map((tarefa) => (
                <TarefaItem
                  key={tarefa.id}
                  tarefa={tarefa}
                  aoAlternar={alternarTarefa}
                  aoRemover={removerTarefa}
                />
              ))}
            </ListaTarefas>
          ) : (
            <EmptyState>Nenhuma tarefa encontrada para este filtro.</EmptyState>
          )}

          <Footer>
            <span>{totalAtivas} ativas</span>
            <span>{totalConcluidas} concluídas</span>
          </Footer>
        </Painel>
      </AppContainer>
    </ThemeProvider>
  );
}
