import mongoose from "mongoose";

const dbConnect = async () => {
  try {
    const mongodbURI = process.env.MONGO_URI;
   await mongoose.connect(mongodbURI);
    mongoose.connection.on("connected", () => {
      console.log("MongoDB Connected");
    });
  } catch (error) {
    mongoose.connection.on("error", (err) => {
      console.log(err);
    });
  }
};

export default dbConnect;
