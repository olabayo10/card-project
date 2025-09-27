export default function Card (props) {

    let badgeTest
    if (props.openSpots === 0) {
        badgeTest = "SOLD OUT"
    } else if (props.location === "online") {
        badgeTest = "ONLINE"
    }

    return (
         <div className="card">
            {badgeTest && <div className="card--badge">{badgeTest}</div>}
            {/* {props.openSpots === 0 &&<div className="card--badge">{badgeTest}</div>} */}
            <img src={props.coverImg} width={20} height={140}  className="card--image"/>
            <div className="card--stats">
                <img src="/Images/star.png" width={20} className="card--star"/>
                <span>{props.stats.rating}</span>
                <span className="gray">{props.stats.reviewCount}</span>
                <span className="gray">{props.location}</span>
            </div>
            <p className="card--title">{props.title}</p>
            <p><span className="bold">{props.price}</span>/person</p>
        </div>

    )
}
