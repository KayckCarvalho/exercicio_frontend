import React from 'react';
import { CheckButton, RemoveButton, TarefaCard, TarefaTexto } from '../styles/components/Tarefa.styles.js';

export default function TarefaItem({ tarefa, aoAlternar, aoRemover }) {
  return (
    <TarefaCard $concluida={tarefa.concluida}>
      <CheckButton
        type="button"
        onClick={() => aoAlternar(tarefa.id)}
        aria-label={tarefa.concluida ? 'Marcar como ativa' : 'Marcar como concluída'}
        $concluida={tarefa.concluida}
      >
        {tarefa.concluida ? '✓' : ''}
      </CheckButton>

      <TarefaTexto $concluida={tarefa.concluida}>{tarefa.texto}</TarefaTexto>

      <RemoveButton type="button" onClick={() => aoRemover(tarefa.id)} aria-label="Remover tarefa">
        x
      </RemoveButton>
    </TarefaCard>
  );
}
