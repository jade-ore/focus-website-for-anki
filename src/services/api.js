export async function fetchCardsDue() {
    const BASE_LINK = 'http://localhost:8765'
    const response = await fetch(BASE_LINK, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            action: "getDeckStats",
            version: 6,
            params: {
                decks: ["main"]
            }
        })
    })
    const data = await response.json()
    const result = data.result

    let total_cards_due = 0
    for (let key of Object.keys(result)) {
        let deck = data.result[key]
        total_cards_due = deck.new_count + deck.learn_count + deck.review_count
    }
    return total_cards_due
}

export async function fetchCardsBurned() {
    const BASE_LINK = 'http://localhost:8765'
    const response = await fetch(BASE_LINK, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            action: "findCards",
            version: 6,
            params: {
                query: "rated:1 -is:learn",
            }
    })
    })
    const data = await response.json()
    const result = data.result
    console.log(data)

    const burnedCards = result.length
    return burnedCards


}
