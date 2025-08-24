import { Link } from 'react-router-dom'
import TimerButton from '../components/TimerButton.jsx'


function Timer() {
    return (
        <>
            
            <h2>timer</h2>
<TimerButton />
            <Link to='/'>
                <button>home</button>
            </Link>

        </>
    )
}

export default Timer