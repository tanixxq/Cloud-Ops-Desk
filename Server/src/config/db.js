import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      'MONGODB_URI is required. Set it in your .env file before starting the server.'
    );
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected successfully');
};
