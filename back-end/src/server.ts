import { app } from './app';
import { config } from './configs/env';
import { db } from './configs/mysql';

const start = async () => {
  try {
    await db.getConnection();

    app.listen(config.PORT, () => {
      console.log(`running on ${config.PORT}`);
    });
  } catch (e) {
    console.error('DB connection error', e);
    process.exit(1);
  }
};

start();