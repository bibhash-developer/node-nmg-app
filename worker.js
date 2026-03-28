const { parentPort } = require('worker_threads');

// Check if it's really running as a worker
if (parentPort) {
  parentPort.on('message', (task) => {
    console.log("Worker received:", task);

    // Example: heavy calculation
    let sum = 0;
    for (let i = 0; i < 1e7; i++) sum += i;

    parentPort.postMessage({ result: sum, task });
  });
} else {
  console.log("❌ This file should not be run directly with `node worker.js`");
}
