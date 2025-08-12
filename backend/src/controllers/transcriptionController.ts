import { Request, Response, NextFunction } from 'express';
import { transcribeAudio, getAllTranscriptions } from '../services/transcriptionService';
import { TranscriptionRequest } from '../types/transcription';
import { MESSAGES } from '../constants/messages';

export const createTranscription = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { audioUrl } = req.body as TranscriptionRequest;
    if (!audioUrl) {
      return res.status(400).json({ error: MESSAGES.ERRORS.AUDIO_URL_REQUIRED });
    }
    const doc = await transcribeAudio(audioUrl);
    return res.status(201).json({ id: doc._id });
  } catch (err) {
    next(err);
  }
};

export const listTranscriptions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const docs = await getAllTranscriptions();
    return res.json(docs);
  } catch (err) {
    next(err);
  }
};