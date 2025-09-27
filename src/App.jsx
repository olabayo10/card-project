import Card from "./Components/Card"
import Navbar from "./Components/Navbar"
import data from "./Data"
export default function App() {

    const cards = data.map(item => {
        return (
            <Card 
                {...item}
                // item = {item}
                // img={item.coverImg}
                // rating={item.stats.rating}
                // reviewCount={item.stats.reviewCount}
                // location={item.location}
                // title={item.title}
                // price={item.price}
                // openSpots={item.openSpots}
            />
        )
    })

    return (
        <div>
            <Navbar/>
            <section className="card--list">
                {cards}
            </section>
        </div>
    )
}