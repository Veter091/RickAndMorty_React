import { useEffect, useState } from 'react'
import Card from '../Card/Card.jsx'
import './Cards.css'

export default function Cards({valueInput, currentPage, setCurrentPage}) {

    const [characters, setCharacters] = useState([])
    const [error, setError] = useState(null)


    const [isPages, setIsPages] = useState(false)
    const [allPages, setAllPages] = useState(1)


    const [currentCharacters, setCurrentCharacters] = useState(null)

    const [loading, setLoading] = useState(false)


    useEffect(() => {

        let ignore = false

        if (valueInput === '') {
            setCharacters([])
            setCurrentCharacters(null)
            setIsPages(false)
            setError(null)  
            setLoading(false)
            return 
        }


        setLoading(true)

           fetch(`https://rickandmortyapi.com/api/character/?name=${valueInput}&page=${currentPage}`)
                .then(response => {

                if (response.status === 404) {
                    setError('Персонаж не найден')
                    setIsPages(false)
                    throw new Error('Персонаж не найден')
                }

                if (!response.ok) {
                    setError('Ошибка запроса')
                    setIsPages(false)
                    throw new Error('Ошибка запроса')
                }

                return response.json()

            })
                .then(result => {
                    if (!ignore) {
                        setCharacters(result.results)
                        setIsPages(true)
                        setAllPages(result.info.pages)
                        setError(null)
                    }
                })
                .catch(err => console.error(err.message))  
                .finally(() => {
                    if (!ignore) setLoading(false)
                    
                })

            return () => {
                ignore = true
            }
        

        
        
    }, [valueInput, currentPage])

    // currentPage = 1 ; allPages = 5

    function previousButton() {

        if (currentPage > 1 && currentPage <= allPages) {
            setCurrentPage(prevCurrentpage => --prevCurrentpage)
            setCurrentCharacters(null)
        }

        else return
    }

    function nextButton() {

        if (currentPage >= 1 && currentPage < allPages) {
            setCurrentPage(prevCurrentpage => ++prevCurrentpage)
            setCurrentCharacters(null)
        }
    }


    console.log(characters)



    return (
        <div className="container">

            <div className="container__buttons">

                <button 
                onClick={previousButton}
                disabled={currentPage === 1 || valueInput === '' ? true : false}
                className="container__button">Назад</button>

                {isPages ?
                <>
                <div className="container__text">Страница {currentPage} из {allPages} </div>
                </>
                : ''}

                

                <button
                onClick={nextButton}
                disabled={currentPage === allPages || valueInput === '' ? true : false} 
                className="container__button">Вперед</button>

            </div>

            {error && error}

            {loading ? 'Загрузка...' 
            : 
            <>
            <ul className="container__ul">
                {characters.map(character => (

                    <li
                    key={character.id}
                    onClick={() => setCurrentCharacters(character)}
                    >
                    <Card
                    character={character}
                    className="container__li"
                    />
                    </li>
                ))}
            </ul>
            </>}

            {currentCharacters && 
            <>
            <div className="container__info">
                <pre>
                {JSON.stringify(currentCharacters, null, 2)}
                </pre>
            </div>
            </>
            }

            

        </div>
    )
}