import './App.css'

import { motion } from "motion/react";

function App() {
  const start = performance.now();

  const worker = new Worker("./lib/worker/anim-worker.ts");

  const coordInstance = Math.sqrt(Math.random() * 100000);

  const handleWorkerPostMessage = () => worker.postMessage([coordInstance, coordInstance]);
  
  while (performance.now() - start < 3500) {
    handleWorkerPostMessage();
  }
  return (
    <motion.div
      initial={{ opacity: coordInstance, y: coordInstance, fill: "forward" }}
      animate={{ x: coordInstance }}
      className="bg-cyan-500 rounded-full p-4 w-64 h-64 transition-all duration-300 transform transform-gpu"
    />
  )
}

export default App
