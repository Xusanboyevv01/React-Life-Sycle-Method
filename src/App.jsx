import './App.css'
import { useState } from 'react'
import LifeCycle from './components/LifeCycle';

function App() {
  const [count, Setcount] = useState(0)

  function increment() {
    Setcount((prev) => prev + 1);
  }
  function decrement() {
    if (count > 0) {
      Setcount((prev) => prev -1);
    }
  }
  function resetCount() {
    Setcount((prev) => (prev = 0))
  }

  return(
    <div>
      <button onClick={increment}>+</button>
      <span>{count}</span>
      <button onClick={decrement}>-</button>

      <button onClick={resetCount}>reset</button>
      <LifeCycle count={count}/>
    </div>
  );
}
export default App