import mongoose from 'mongoose';
import { MESSAGES } from '../constants/messages';

export const config = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error(MESSAGES.ERRORS.MONGO_URI_NOT_SET);
  try {
    await mongoose.connect(uri);
    console.log(MESSAGES.INFO.MONGO_CONNECTED);
  } catch (err) {
    console.error(MESSAGES.ERRORS.MONGO_CONNECTION_ERROR + ':', err);
    process.exit(1);
  }
};