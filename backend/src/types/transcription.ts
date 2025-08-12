export interface TranscriptionRequest {
  audioUrl: string;
}

export interface TranscriptionResponse {
  id: string;
}

export interface TranscriptionRecord {
  _id: string;
  audioUrl: string;
  transcription: string;
  createdAt: string;
}