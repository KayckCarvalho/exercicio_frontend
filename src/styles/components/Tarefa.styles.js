import styled from 'styled-components';

export const AppContainer = styled.main`
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: 2rem 1rem;
`;

export const Painel = styled.section`
  width: min(100%, 46rem);
  padding: clamp(1rem, 4vw, 2rem);
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 1.35rem;
  background: ${({ theme }) => theme.panel};
  box-shadow: ${({ theme }) => theme.shadow};
`;

export const Formulario = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 3rem;
  gap: 0.75rem;
  margin: 1.5rem 0 1rem;
`;

export const InputTarefa = styled.input`
  width: 100%;
  min-height: 3rem;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 0.85rem;
  padding: 0 1rem;
  color: ${({ theme }) => theme.text};
  background: ${({ theme }) => theme.panelStrong};
  outline: none;
  transition: border-color 160ms ease, box-shadow 160ms ease;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.primary}24;
  }
`;

export const AddButton = styled.button`
  display: grid;
  min-width: 3rem;
  min-height: 3rem;
  place-items: center;
  border: 0;
  border-radius: 0.85rem;
  color: ${({ theme }) => (theme.mode === 'dark' ? '#111816' : '#ffffff')};
  background: ${({ theme }) => theme.primary};
  font-size: 1.8rem;
  font-weight: 800;
  line-height: 1;
  transition: transform 160ms ease, background 160ms ease;

  &:hover {
    transform: translateY(-1px);
    background: ${({ theme }) => theme.primaryStrong};
  }
`;

export const FiltrosContainer = styled.nav`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
  gap: 0.45rem;
  align-items: center;
  margin-bottom: 1rem;
  padding: 0.35rem;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 0.9rem;
  background: ${({ theme }) => theme.panelStrong};

  strong {
    display: grid;
    min-width: 2.3rem;
    min-height: 2.3rem;
    place-items: center;
    border-radius: 0.7rem;
    color: ${({ theme }) => theme.primaryStrong};
    background: ${({ theme }) => theme.primary}18;
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;

    strong {
      display: none;
    }
  }
`;

export const BotaoFiltro = styled.button`
  min-height: 2.3rem;
  border: 0;
  border-radius: 0.7rem;
  color: ${({ $ativo, theme }) => ($ativo ? (theme.mode === 'dark' ? '#111816' : '#ffffff') : theme.muted)};
  background: ${({ $ativo, theme }) => ($ativo ? theme.primary : 'transparent')};
  font-size: 0.9rem;
  font-weight: 800;
  transition: background 160ms ease, color 160ms ease;

  &:hover {
    color: ${({ $ativo, theme }) => ($ativo ? (theme.mode === 'dark' ? '#111816' : '#ffffff') : theme.text)};
    background: ${({ $ativo, theme }) => ($ativo ? theme.primaryStrong : `${theme.primary}16`)};
  }
`;

export const ListaTarefas = styled.ul`
  display: grid;
  gap: 0.7rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const TarefaCard = styled.li`
  display: grid;
  grid-template-columns: 2.25rem minmax(0, 1fr) 2.25rem;
  gap: 0.75rem;
  align-items: center;
  min-height: 4rem;
  padding: 0.75rem;
  border: 1px solid ${({ $concluida, theme }) => ($concluida ? `${theme.primary}66` : theme.border)};
  border-radius: 0.95rem;
  background: ${({ theme }) => theme.panelStrong};
  opacity: ${({ $concluida }) => ($concluida ? 0.78 : 1)};
  transition: transform 160ms ease, border-color 160ms ease, opacity 160ms ease;

  &:hover {
    transform: translateY(-1px);
    border-color: ${({ theme }) => theme.primary};
  }
`;

export const CheckButton = styled.button`
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  place-items: center;
  border: 2px solid ${({ $concluida, theme }) => ($concluida ? theme.primary : theme.border)};
  border-radius: 50%;
  color: ${({ theme }) => (theme.mode === 'dark' ? '#111816' : '#ffffff')};
  background: ${({ $concluida, theme }) => ($concluida ? theme.primary : 'transparent')};
  font-weight: 900;
`;

export const TarefaTexto = styled.span`
  min-width: 0;
  overflow-wrap: anywhere;
  color: ${({ theme }) => theme.text};
  font-size: 1rem;
  font-weight: 700;
  text-decoration: ${({ $concluida }) => ($concluida ? 'line-through' : 'none')};
`;

export const RemoveButton = styled.button`
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: ${({ theme }) => theme.muted};
  background: transparent;
  font-size: 1.1rem;
  font-weight: 900;
  line-height: 1;
  transition: color 160ms ease, background 160ms ease;

  &:hover {
    color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accent}18;
  }
`;

export const EmptyState = styled.p`
  margin: 0;
  padding: 2rem 1rem;
  border: 1px dashed ${({ theme }) => theme.border};
  border-radius: 0.95rem;
  color: ${({ theme }) => theme.muted};
  text-align: center;
  font-weight: 700;
`;

export const Footer = styled.footer`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.25rem;
  color: ${({ theme }) => theme.muted};
  font-size: 0.9rem;
  font-weight: 800;
`;
