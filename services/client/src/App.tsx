import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>Hello World</div>
      <div>{count}</div>
      <button onClick={() => setCount((count) => count + 1)}>Count</button>
    </>
  );
}
