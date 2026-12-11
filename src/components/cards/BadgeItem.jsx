import './BadgeItem.css'

export default function badgeItem({id, code, label, conditionDescription}) {
    return (
        <div className="card">
            <div className="container">
                <h4><b>{id} | {label}</b></h4>
                <hr></hr>
                <p>Code : {code}</p>
                <p>{conditionDescription}</p>
            </div>
        </div>
    )
}