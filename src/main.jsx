import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import NetWorkErrorPage from './components/ErrorPage.jsx'
import { ErrorBoundary } from 'react-error-boundary'
import { CounterProvider } from './context/CounterContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ErrorBoundary FallbackComponent={NetWorkErrorPage}>
      <CounterProvider>
          <App />
      </CounterProvider>
        
        </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
)
