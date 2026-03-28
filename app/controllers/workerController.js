const { Worker } = require('bullmq');

const worker = new Worker('email', async (job) => {
  console.log(`Sending email to ${job.data.email}`);
});