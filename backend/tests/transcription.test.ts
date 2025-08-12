import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/app';
import Transcription from '../src/models/Transcription';

/**
 * On some Windows setups, MongoMemoryServer can fail to start due to antivirus / perms.
 * This test tries in-memory first, and if it fails, falls back to real Mongo using MONGO_URI.
 */
describe('POST /transcription', () => {
  let mongoServer: MongoMemoryServer | null = null;
  let usingMemory = false;

  beforeAll(async () => {
    try {
      mongoServer = await MongoMemoryServer.create({
        instance: {
          dbName: 'voiceowl_test',
        },
      });
      const uri = mongoServer.getUri();
      process.env.MONGO_URI = uri;
      await mongoose.connect(uri);
      usingMemory = true;
    } catch (err) {
      // Fallback to real Mongo if provided
      const realUri = process.env.MONGO_URI;
      if (!realUri) {
        throw new Error('Failed to start MongoMemoryServer and no MONGO_URI provided in env');
      }
      await mongoose.connect(realUri);
      usingMemory = false;
    }
  });

  afterAll(async () => {
    await mongoose.disconnect();
    if (mongoServer && usingMemory) {
      await mongoServer.stop();
    }
  });

  afterEach(async () => {
    await Transcription.deleteMany({});
  });

  it('should create a transcription and return id', async () => {
    const res = await request(app)
      .post('/transcription')
      .send({ audioUrl: 'https://test.com/audio.mp3' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    const doc = await Transcription.findById(res.body.id);
    expect(doc).not.toBeNull();
    expect(doc?.audioUrl).toBe('https://test.com/audio.mp3');
    expect(doc?.transcription).toBe('transcribed text');
  });

  it('should return 400 if audioUrl is missing', async () => {
    const res = await request(app).post('/transcription').send({});
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});