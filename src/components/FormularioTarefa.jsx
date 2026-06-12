import React from 'react';
import { useState } from 'react';
import { AddButton, Formulario, InputTarefa } from '../styles/components/Tarefa.styles.js';

export default function FormularioTarefa({ aoAdicionar }) {
  const [texto, setTexto] = useState('');

  function enviarFormulario(event) {
    event.preventDefault();
    const tarefa = texto.trim();

    if (!tarefa) {
      return;
    }

    aoAdicionar(tarefa);
    setTexto('');
  }

  return (
    <Formulario onSubmit={enviarFormulario}>
      <InputTarefa
        type="text"
        placeholder="Digite uma nova tarefa..."
        value={texto}
        onChange={(event) => setTexto(event.target.value)}
        maxLength={80}
      />
      <AddButton type="submit" aria-label="Adicionar tarefa">
        +
      </AddButton>
    </Formulario>
  );
}
