export const MESSAGES = {
  INFO: {
    API_ROOT: 'VoiceOwl API',
    SERVER_RUNNING: (port: number | string) => `Server running on port ${port}`,
    MONGO_CONNECTED: 'MongoDB connected',
  },
  ERRORS: {
    MONGO_URI_NOT_SET: 'MONGO_URI not set',
    MONGO_CONNECTION_ERROR: 'MongoDB connection error',
    INTERNAL_SERVER_ERROR: 'Internal Server Error',
    AUDIO_URL_REQUIRED: 'audioUrl is required',
    DOWNLOAD_FAILED: 'Download failed',
  },
};

