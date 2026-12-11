import './ChallengeCard.css'

export default function ChallengeCard({id, title, difficulty, points, description}) {
    return (
        <div className="card">
            <div className="container">
                {/*<img*/}
                {/*    src={image}*/}
                {/*    alt="defi"*/}
                {/*/>*/}
                <h4><b>{id} | {title}</b></h4>
                <hr></hr>
                <p>Difficulté : {difficulty}</p>
                <p>Vaut : {points} point(s)</p>
                <p>{description}</p>
            </div>
        </div>
    )
}