import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Timer from './pages/Timer.jsx'

function App() {
  return (
    <div>
      <main>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/timer' element={<Timer />}></Route>
        </Routes>
      </main>
    </div>
  )
}

export default App
