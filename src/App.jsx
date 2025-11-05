import './App.css'
import MooreMachine from './Components/MooreMachine'

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Moore Machine Simulator</h1>
        <p className="subtitle">Theory of Computation - Finite State Machine</p>
      </header>
      <MooreMachine />
    </div>
  )
}

export default App
