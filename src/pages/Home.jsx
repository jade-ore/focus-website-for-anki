import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import {fetchCardsDue, fetchCardsBurned} from '../services/api.js'

function Home() {
    let [cardsDue, setCardsDue] = useState(0)
    let [burnedCards, setBurnedCards] = useState(0)
    let [loading, setLoading] = useState(false)
    
    useEffect(() => {
        const loadDeckStats = async () => {
            if (loading) return
            setLoading(true)
            try {
                let numberDue = await fetchCardsDue()
                let cardsBurned = await fetchCardsBurned()
                setCardsDue(numberDue)
                setBurnedCards(cardsBurned)
            } catch (err) {
                console.log(err)
                setCardsDue("cards didn't load properly")
                setBurnedCards("uhhh")
            } finally {
                setLoading(false)
            }
        }
        loadDeckStats()
    }, [])

    return <div className="home">
        <div className="num-of-cards">
            <h2>Cards due</h2>
            <p>{loading ? "Loading..." : `${cardsDue} due`}</p>
        </div>
        <div className="burned-cards"></div>
            <h2>Burned Cards</h2>
            
            <p>{loading ? "Loading..." : `${burnedCards} burned`}</p>
        <Link to='/timer'>
        <button className="start-focus-timer">Start focus timer</button>
        </Link>
    </div>
}

export default Home