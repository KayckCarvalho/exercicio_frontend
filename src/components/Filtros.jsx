import React from 'react';
import { BotaoFiltro, FiltrosContainer } from '../styles/components/Tarefa.styles.js';

const filtros = [
  { id: 'todas', rotulo: 'Todas' },
  { id: 'ativas', rotulo: 'Ativas' },
  { id: 'concluidas', rotulo: 'Concluídas' },
];

export default function Filtros({ filtroAtual, aoFiltrar, total }) {
  return (
    <FiltrosContainer aria-label="Filtros de tarefas">
      {filtros.map((filtro) => (
        <BotaoFiltro
          key={filtro.id}
          type="button"
          $ativo={filtroAtual === filtro.id}
          onClick={() => aoFiltrar(filtro.id)}
        >
          {filtro.rotulo}
        </BotaoFiltro>
      ))}
      <strong>{total}</strong>
    </FiltrosContainer>
  );
}
