import './Input.css'

export default function Input({valueInput, setValueInput}) {


    return (

        <input
        value={valueInput}
        onChange={(e) => setValueInput(e.target.value)} 
        type="text"
        placeholder='Введите имя...' />
    )
}