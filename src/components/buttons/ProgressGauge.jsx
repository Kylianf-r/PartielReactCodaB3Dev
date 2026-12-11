import './ProgressGauge.css'

export default function ProgressGaugePage() {
    return (
        <div className="progress">
            <label htmlFor="file">Ton défi avance : </label>
            <progress id="file" value="67" max="100"> 32% </progress>
        </div>
)
}