import { useEffect, useState } from 'react'
import './App.css'
import Title from './assets/Title/Title.jsx'
import Input from './assets/Input/Input.jsx'
import Cards from './assets/Cards/Cards.jsx'

function App() {

  const [valueInput, setValueInput] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const [debounceValueInput, setDebounceValueInput] = useState('')

  function updateInputValue(value) {
    setValueInput(value)
    setCurrentPage(1)

  }

  useEffect(() => {

    const timerId = setTimeout(() => {
      setDebounceValueInput(valueInput)
    }, 400)

    return () => {
      clearTimeout(timerId)
    }

  }, [valueInput])


 

  return (
    <>
      <Title/>

      <Input
      valueInput={valueInput}
      setValueInput={updateInputValue}
      />

      <Cards
      valueInput={debounceValueInput}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      />

    </>
  )
}

export default App
  