import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    min-width: 320px;
    min-height: 100vh;
    font-family:
      Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: ${({ theme }) => theme.text};
    background:
      radial-gradient(circle at top left, ${({ theme }) => theme.primary}24, transparent 34rem),
      linear-gradient(135deg, ${({ theme }) => theme.background}, ${({ theme }) => theme.panel});
    transition: color 180ms ease, background 180ms ease;
  }

  button,
  input {
    font: inherit;
  }

  button {
    cursor: pointer;
  }

  #root {
    min-height: 100vh;
  }
`;
