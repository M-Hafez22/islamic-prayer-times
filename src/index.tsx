import React from 'react';
import ReactDOM from "react-dom/client";
import './index.css';
import App from './App';
import { ThemeProvider } from './components/contexts/ThemeContext'

const root = document.getElementById("root")
if(!root) {
  throw new Error("No Element with 'root' id")
}
ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);

