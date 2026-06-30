import mongoose from 'mongoose';

export function connectDB() {
    if (!process.env.MONGO_URI) {
        console.error('MongoDB connection error: MONGO_URI is not defined');
        return;
    }

    mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log('MongoDB connected'))
        .catch((err) => console.error('MongoDB connection error:', err));
}

