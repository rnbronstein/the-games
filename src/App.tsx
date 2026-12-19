import { useState } from 'react'
import { CategoryList } from './components/CategoryList'

function App() {
  return (
    <>
      <section id="header">
		    <h1>It Is Time To Play The Games</h1>
      </section>
      <section id="main">
        <div id="explainer"></div>
        <CategoryList/>
      </section>
    </>
  )

  
}

export default App
