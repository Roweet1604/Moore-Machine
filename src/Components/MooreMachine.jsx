import { useEffect, useState } from 'react'
import './MooreMachine.css'

function MooreMachine() {
  const [states, setStates] = useState(['q0', 'q1', 'q2'])
  const [inputSymbols, setInputSymbols] = useState(['0', '1'])
  const [transitions, setTransitions] = useState({})
  const [outputs, setOutputs] = useState({})
  const [startState, setStartState] = useState('q0')
  const [inputString, setInputString] = useState('')
  const [simulation, setSimulation] = useState(null)
  const [newState, setNewState] = useState('')
  const [newSymbol, setNewSymbol] = useState('')

  useEffect(() => {
    loadExampleMachine()
  }, [])

  const loadExampleMachine = () => {
    const exampleStates = ['q0', 'q1', 'q2']
    const exampleSymbols = ['0', '1']
    const exampleTransitions = {
      'q0-0': 'q0',
      'q0-1': 'q1',
      'q1-0': 'q2',
      'q1-1': 'q1',
      'q2-0': 'q0',
      'q2-1': 'q1'
    }
    const exampleOutputs = {
      'q0': '0',
      'q1': '0',
      'q2': '1'
    }

    setStates(exampleStates)
    setInputSymbols(exampleSymbols)
    setTransitions(exampleTransitions)
    setOutputs(exampleOutputs)
    setStartState('q0')
  }

  const addState = () => {
    if (newState && !states.includes(newState)) {
      setStates([...states, newState])
      setOutputs({ ...outputs, [newState]: '0' })
      setNewState('')
    }
  }

  const removeState = (state) => {
    if (states.length > 1) {
      const newStates = states.filter(s => s !== state)
      setStates(newStates)

      const newOutputs = { ...outputs }
      delete newOutputs[state]
      setOutputs(newOutputs)

      const newTransitions = {}
      Object.keys(transitions).forEach(key => {
        if (!key.startsWith(state + '-') && transitions[key] !== state) {
          newTransitions[key] = transitions[key]
        }
      })
      setTransitions(newTransitions)

      if (startState === state) {
        setStartState(newStates[0])
      }
    }
  }

  const addInputSymbol = () => {
    if (newSymbol && !inputSymbols.includes(newSymbol)) {
      setInputSymbols([...inputSymbols, newSymbol])
      setNewSymbol('')
    }
  }

  const removeInputSymbol = (symbol) => {
    if (inputSymbols.length > 1) {
      setInputSymbols(inputSymbols.filter(s => s !== symbol))

      const newTransitions = {}
      Object.keys(transitions).forEach(key => {
        if (!key.endsWith('-' + symbol)) {
          newTransitions[key] = transitions[key]
        }
      })
      setTransitions(newTransitions)
    }
  }

  const updateTransition = (fromState, symbol, toState) => {
    const key = `${fromState}-${symbol}`
    setTransitions({ ...transitions, [key]: toState })
  }

  const updateOutput = (state, output) => {
    setOutputs({ ...outputs, [state]: output })
  }

  const simulateMachine = () => {
    if (!inputString) {
      alert('Please enter an input string')
      return
    }

    const validSymbols = inputString.split('').every(char => inputSymbols.includes(char))
    if (!validSymbols) {
      alert('Input string contains invalid symbols. Only use: ' + inputSymbols.join(', '))
      return
    }

    let currentState = startState
    const steps = []
    let outputString = ''

    outputString += outputs[currentState] || '?'
    steps.push({
      step: 0,
      input: 'START',
      currentState: currentState,
      output: outputs[currentState] || '?',
      outputString: outputString
    })

    const inputArray = inputString.split('')

    for (let i = 0; i < inputArray.length; i++) {
      const symbol = inputArray[i]
      const transitionKey = `${currentState}-${symbol}`
      const nextState = transitions[transitionKey]

      if (!nextState) {
        alert(`No transition defined for state ${currentState} with input ${symbol}`)
        return
      }

      currentState = nextState
      const output = outputs[currentState] || '?'
      outputString += output

      steps.push({
        step: i + 1,
        input: symbol,
        currentState: currentState,
        output: output,
        outputString: outputString
      })
    }

    setSimulation({
      steps: steps,
      finalOutput: outputString,
      finalState: currentState
    })
  }

  const resetSimulation = () => {
    setSimulation(null)
    setInputString('')
  }

  const clearMachine = () => {
    setStates(['q0'])
    setInputSymbols(['0', '1'])
    setTransitions({})
    setOutputs({ 'q0': '0' })
    setStartState('q0')
    setSimulation(null)
    setInputString('')
  }

  return (
    <div className="moore-machine-container">
      <div className="info-box">
        <h3>About Moore Machine</h3>
        <p>
          A Moore Machine is a finite state machine where outputs depend only on the current state.
          This example detects if a binary string ends with '01' - the output is '1' when in state q2 (after reading '01').
        </p>
      </div>

      <div className="machine-definition">
        <h2>Machine Definition</h2>

        <div className="section">
          <h3>States</h3>
          <div className="items-container">
            {states.map((state, index) => (
              <div key={index} className="item-chip">
                <span>{state}</span>
                {states.length > 1 && (
                  <button onClick={() => removeState(state)} className="remove-btn">×</button>
                )}
              </div>
            ))}
          </div>
          <div className="add-item">
            <input
              type="text"
              placeholder="New state (e.g., q3)"
              value={newState}
              onChange={(e) => setNewState(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addState()}
            />
            <button onClick={addState} className="add-btn">Add State</button>
          </div>
        </div>

        <div className="section">
          <h3>Input Symbols</h3>
          <div className="items-container">
            {inputSymbols.map((symbol, index) => (
              <div key={index} className="item-chip">
                <span>{symbol}</span>
                {inputSymbols.length > 1 && (
                  <button onClick={() => removeInputSymbol(symbol)} className="remove-btn">×</button>
                )}
              </div>
            ))}
          </div>
          <div className="add-item">
            <input
              type="text"
              placeholder="New symbol (e.g., 2)"
              value={newSymbol}
              onChange={(e) => setNewSymbol(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addInputSymbol()}
            />
            <button onClick={addInputSymbol} className="add-btn">Add Symbol</button>
          </div>
        </div>

        <div className="section">
          <h3>Start State</h3>
          <select value={startState} onChange={(e) => setStartState(e.target.value)}>
            {states.map((state, index) => (
              <option key={index} value={state}>{state}</option>
            ))}
          </select>
        </div>

        <div className="section">
          <h3>Transition Function δ</h3>
          <div className="transition-table">
            <table>
              <thead>
                <tr>
                  <th>State</th>
                  {inputSymbols.map((symbol, index) => (
                    <th key={index}>Input: {symbol}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {states.map((state, stateIndex) => (
                  <tr key={stateIndex}>
                    <td className="state-cell">{state}</td>
                    {inputSymbols.map((symbol, symbolIndex) => (
                      <td key={symbolIndex}>
                        <select
                          value={transitions[`${state}-${symbol}`] || ''}
                          onChange={(e) => updateTransition(state, symbol, e.target.value)}
                        >
                          <option value="">-</option>
                          {states.map((s, i) => (
                            <option key={i} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="section">
          <h3>Output Function λ (Moore Machine)</h3>
          <div className="output-table">
            <table>
              <thead>
                <tr>
                  <th>State</th>
                  <th>Output</th>
                </tr>
              </thead>
              <tbody>
                {states.map((state, index) => (
                  <tr key={index}>
                    <td className="state-cell">{state}</td>
                    <td>
                      <input
                        type="text"
                        value={outputs[state] || ''}
                        onChange={(e) => updateOutput(state, e.target.value)}
                        placeholder="Output value"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="action-buttons">
          <button onClick={loadExampleMachine} className="secondary-btn">Load Example</button>
          <button onClick={clearMachine} className="secondary-btn">Clear All</button>
        </div>
      </div>

      <div className="simulation-section">
        <h2>Simulation</h2>
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter input string (e.g., 0101)"
            value={inputString}
            onChange={(e) => setInputString(e.target.value)}
            className="input-string"
          />
          <button onClick={simulateMachine} className="simulate-btn">Simulate</button>
          <button onClick={resetSimulation} className="reset-btn">Reset</button>
        </div>

        {simulation && (
          <div className="simulation-results">
            <div className="result-summary">
              <h3>Results</h3>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="label">Input String:</span>
                  <span className="value">{inputString}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Output String:</span>
                  <span className="value">{simulation.finalOutput}</span>
                </div>
                <div className="summary-item">
                  <span className="label">Final State:</span>
                  <span className="value">{simulation.finalState}</span>
                </div>
              </div>
            </div>

            <h3>Step-by-Step Transitions</h3>
            <div className="steps-table">
              <table>
                <thead>
                  <tr>
                    <th>Step</th>
                    <th>Input Symbol</th>
                    <th>Current State</th>
                    <th>State Output</th>
                    <th>Output String</th>
                  </tr>
                </thead>
                <tbody>
                  {simulation.steps.map((step, index) => (
                    <tr key={index} className={step.step === 0 ? 'initial-step' : ''}>
                      <td>{step.step}</td>
                      <td className="input-cell">{step.input}</td>
                      <td className="state-cell">{step.currentState}</td>
                      <td className="output-cell">{step.output}</td>
                      <td className="output-string-cell">{step.outputString}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MooreMachine
