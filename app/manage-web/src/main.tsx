import React from 'react'
import ReactDOM from 'react-dom/client'
import './assets/index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'
import { SWRConfig } from 'swr'
import { swrFetcher } from './utils/swr'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SWRConfig value={{ fetcher: swrFetcher, revalidateOnFocus: false, shouldRetryOnError: false, dedupingInterval: 2000 }}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </SWRConfig>
  </React.StrictMode>,
)
