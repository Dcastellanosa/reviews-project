import React from 'react'
import { ProductProvider } from './context/ProductContext'
import { Products } from './components'
import './App.css'

function App() {

  return (
    <ProductProvider>
      <div className="app">
        <Products />
      </div>
    </ProductProvider>
  )
}

export default App
