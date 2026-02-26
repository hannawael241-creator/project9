import express from 'express';
import { connectDB } from './DB/connection.js';
import userRouter from "./module/user/user.controller.js";
import  noteRouter  from "./module/note/note.controller.js";
const app = express()
const port = 3000


connectDB();


app.use(express.json())
app.use('/user', userRouter);
app.use('/note', noteRouter);
app.listen(port, () => console.log(`application is running on port ${port}!`));