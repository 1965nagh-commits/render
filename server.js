const app = require('./src/app');
const connectDatabase = require('./src/config/db');
const env = require('./src/config/env');

async function start() {
  try {
    await connectDatabase();
    console.log('Connected to MongoDB');

    app.listen(env.port, () => {
      console.log(`GoalFlow API listening on port ${env.port} (${env.nodeEnv})`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason);
});
