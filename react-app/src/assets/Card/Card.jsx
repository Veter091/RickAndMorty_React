import './Card.css'

export default function Card({character}) {


    return (
        <div className="card">
            <div className="card__img"><img src={character.image} alt={character.name} /></div>
            <div className="card__title"> {character.name} </div>
        </div>
    )
}