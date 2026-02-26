import mongoose from "mongoose";

const connectDB = async ()=> { 
return mongoose.connect('mongodb://127.0.0.1:27017/sticky-notes')
.then(() => {
    console.log('db connected successfully');

  }).catch(() => {
    console.log('fail to connect to db');
  });
}

export { connectDB }