import mongoose from 'mongoose';
import{env} from "./env.js";

export const connectDB = async () => {
    try {
        await mongoose.connect(env.MONGODB_URL);
        console.log("MONGDB connected successfully ---> ", mongoose.connection.host);
    } catch (error) {
        console.error("MONGODB connection failed ---->", error.massage);
        console.error("Stack trace:", error.stack);
        process.exit(1);
    }
}