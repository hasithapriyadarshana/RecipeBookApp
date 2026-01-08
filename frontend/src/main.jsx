import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import RecipeDetail from './components/RecipeDetail.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <RecipeDetail/>
  </StrictMode>,
)
