import { useState } from "react";
import Counter from "./Counter";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Debugging Checkpoint</h1>
      {/* BUG: setCount is not passed */}
      <Counter count={count} />
    </div>
  );
}

export default App;