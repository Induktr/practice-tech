onmessage = (e: MessageEvent<[number, number]>) => {
  console.log("Worker: Message received from main script");

  const [x, y] = e.data;
  const result = Math.hypot(x, y);

  if(Number.isSafeInteger(result) || Math.abs(result - Math.round(result)) < Number.EPSILON) {
    console.log(`Worker: Posting valid result: ${result}`);
    postMessage(result);
  } else {
    console.log(`Worker: Posting invalid result: ${result}`);
    postMessage(`Invalid result: ${result}`);
  }
};