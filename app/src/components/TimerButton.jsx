import { useState, useRef, useEffect } from 'react'

function TimerButton() {
    const intervalRef = useRef(null)
    const [time, setTime] = useState(30)
    const [isRunning, setIsRunning] = useState(false)
    const [displayedTime, setDisplayedtime] = useState()

    useEffect(() => {
        if (isRunning && time > 0) {
            intervalRef.current = setInterval(() => {
                setTime((prev) => prev - 1)
            }, 1000)
        }
        else {
            clearInterval(intervalRef.current)
            intervalRef.current = null
            return
        }

    }, [isRunning])

    useEffect(() => {
        if (time <= 0) {
            setDisplayedtime("nothing")
            clearInterval(intervalRef.current)
            intervalRef.current = false
            setIsRunning(false)
            return
        }
        let minutes = Math.floor(time / 60)
        let seconds = time % 60
        if (seconds < 10) {seconds = `0${seconds}`}
        setDisplayedtime(`${minutes}:${seconds}`)
    }, [time])

    const startTimer = (timeEntered) => {
        if (isRunning) return
        setIsRunning(true)
        setTime(timeEntered)
    }

    return (
        <div>
            <p>{displayedTime}</p>
            <button onClick={() => startTimer(120)}>start timer</button>
        </div>
    )
}

export default TimerButton