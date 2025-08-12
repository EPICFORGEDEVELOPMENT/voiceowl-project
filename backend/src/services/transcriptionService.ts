import Transcription, { ITranscription } from '../models/Transcription';
import { retry } from '../utils/retry';
import { MESSAGES } from '../constants/messages';

export async function downloadAudioMock(audioUrl: string): Promise<void> {
  const isTest = process.env.NODE_ENV === 'test';
  return retry(async () => {
    await new Promise((res) => setTimeout(res, 200));
    if (!isTest && Math.random() < 0.3) {
      throw new Error(MESSAGES.ERRORS.DOWNLOAD_FAILED);
    }
  }, 3, 300);
}

export async function transcribeAudio(audioUrl: string): Promise<ITranscription> {
  await downloadAudioMock(audioUrl);
  const transcription = 'transcribed text';
  const doc = new Transcription({ audioUrl, transcription });
  await doc.save();
  return doc;
}

export async function getAllTranscriptions(): Promise<ITranscription[]> {
  return Transcription.find().sort({ createdAt: -1 });
}