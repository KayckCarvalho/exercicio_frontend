import React from 'react';
import { HeaderActions, HeaderContainer, HeaderText, ThemeButton } from '../styles/components/Header.styles.js';

export default function Header({ temaEscuro, alternarTema, totalAtivas }) {
  return (
    <HeaderContainer>
      <HeaderText>
        <span>Minhas tarefas</span>
        <h1>Organize o dia com foco</h1>
        <p>{totalAtivas === 1 ? '1 tarefa ativa agora' : `${totalAtivas} tarefas ativas agora`}</p>
      </HeaderText>

      <HeaderActions>
        <ThemeButton type="button" onClick={alternarTema} aria-label="Alternar tema">
          <span>{temaEscuro ? 'Claro' : 'Escuro'}</span>
        </ThemeButton>
      </HeaderActions>
    </HeaderContainer>
  );
}
