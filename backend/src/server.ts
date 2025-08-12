import dotenv from 'dotenv';
import app from './app';
import { config } from './config/db';

dotenv.config();

const PORT = process.env.PORT || 5000;

(async () => {
  await config();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})();