import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import NetWorkErrorPage from './components/ErrorPage.jsx'
import { ErrorBoundary } from 'react-error-boundary'
import { CounterProvider } from './context/CounterContext.jsx'
import Login from './pages/Login.jsx'
import { LoginProvider } from './context/LoginContext.jsx'
import { Provider } from 'react-redux'
import homePageStore from './redux/store.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ErrorBoundary FallbackComponent={NetWorkErrorPage}>
      <CounterProvider>
        <LoginProvider>
          <Provider store={homePageStore}>
              <App />
          </Provider>
          </LoginProvider>
      </CounterProvider>
        
        </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
)
