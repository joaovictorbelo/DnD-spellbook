import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { themeDark } from './styles/theme'
import App from './App.tsx'
import { PrimaryContainer } from './styles/basicComponents.ts';
import { ThemeProvider } from 'styled-components';

type ThemeType = typeof themeDark;

declare module 'styled-components' {
  export interface DefaultTheme extends ThemeType {}
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={themeDark}>
      <PrimaryContainer>
        <App />
      </PrimaryContainer>
    </ThemeProvider>  
  </StrictMode>,
)
