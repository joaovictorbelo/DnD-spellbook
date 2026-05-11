import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { themeDark } from './styles/theme'
import { ConfigProvider } from 'antd'
import App from './App.tsx'
import './index.css';
import { PrimaryContainer } from './styles/basicComponents.ts';
import { ThemeProvider } from 'styled-components';

type ThemeType = typeof themeDark;

declare module 'styled-components' {
  export interface DefaultTheme extends ThemeType { }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={themeDark}>
      <ConfigProvider
        theme={{
          token: {
            // Change your font here
            fontFamily: 'Inter, sans-serif',
          },
        }}
      >
        <PrimaryContainer>
          <App />
        </PrimaryContainer>
      </ConfigProvider>
    </ThemeProvider>
  </StrictMode>,
)
