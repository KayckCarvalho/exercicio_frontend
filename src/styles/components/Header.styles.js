import styled from 'styled-components';

export const HeaderContainer = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.35rem;
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;

export const HeaderText = styled.div`
  display: grid;
  gap: 0.35rem;

  span {
    color: ${({ theme }) => theme.accent};
    font-size: 0.78rem;
    font-weight: 800;
    text-transform: uppercase;
  }

  h1 {
    margin: 0;
    max-width: 12ch;
    color: ${({ theme }) => theme.text};
    font-size: clamp(2rem, 8vw, 3.8rem);
    line-height: 0.95;
    letter-spacing: 0;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.muted};
    font-weight: 600;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
`;

export const ThemeButton = styled.button`
  min-width: 5rem;
  min-height: 2.5rem;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 999px;
  color: ${({ theme }) => theme.text};
  background: ${({ theme }) => theme.panelStrong};
  box-shadow: inset 0 0 0 1px ${({ theme }) => theme.primary}16;
  transition: transform 160ms ease, border-color 160ms ease;

  &:hover {
    transform: translateY(-1px);
    border-color: ${({ theme }) => theme.primary};
  }

  span {
    font-size: 0.82rem;
    font-weight: 800;
  }
`;
