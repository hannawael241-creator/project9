import mongoose from "mongoose";
import { noteModel, userModel } from "../../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const createNote = async (body, userId) => {
  const note = await noteModel.create({
    ...body,
    userId
  });

  return { message: "Note created", note };
};

export const getUserNotes = async (userId) => {
  const notes = await noteModel.find({ userId });
  return notes;
};

export const updateNote = async (noteId , userId , body)=> {
    const note = await noteModel.findById(noteId);
    if(!note) throw new Error ("this Note not found");
        
    if(note.userId.equals(new mongoose.Types.ObjectId(userId) !== userId)) 
        throw new Error ("You're not the owner");
        
    note.title = body.title || note.title;
    note.content = body.content || note.content;

  await note.save();
  return note;   
};

export const replaceNote = async (noteId, userId, body) => {
  const note = await noteModel.findById(noteId);
  if (!note) throw new Error("Note not found");

  if (note.userId.equals(new mongoose.Types.ObjectId(userId)!== userId))
    throw new Error("You are not the owner");

  note.title = body.title;
  note.content = body.content;

  await note.save();

  return note;
};

export const updateAllNotesTitle = async (userId, newTitle) => {
  const notes = await noteModel.find({ userId });
  if (!notes.length) throw new Error("No note found");

  await noteModel.updateMany(
    { userId },
    { title: newTitle }
  );
  return { updatedCount: notes.length };
};

export const deleteNote = async ( noteId , userId) =>{
    const note = await noteModel.findById(noteId);
    //console.log("Token userId:", userId);
    if(!note) throw new Error ("note not found to delete");
    if (note.userId.toString() !== userId)
    throw new Error ("You are not the owner!");

    await note.deleteOne();
    return note

};

export const getPaginatedNotes = async (userId, page, limit) => {

  const skip = (page - 1) * limit;

  const notes = await noteModel.find({ userId })
    .sort({ createdAt: -1 }) 
    .skip(skip)
    .limit(Number(limit));
  return notes;
};


export const getNoteById = async (noteId , userId)=>{
    const notes = await noteModel.findById(noteId)
    if(!notes) throw new Error ("Note not Found");
  if (notes.userId.equals(new mongoose.Types.ObjectId(userId)!== userId))
      throw new Error ("you're not the owner");
    return notes;
};

export const getNoteByContent = async (content, userId) => {
  const note = await noteModel.findOne({
    content,
    userId
  });

  if (!note) throw new Error("No note found");
  return note;
};

export const getNotesWithUser = async (userId) => {

  const notes = await noteModel
    .find({ userId })
    .select("title userId createdAt")
    .populate({
      path: "userId",
      select: "email"
    });
    if(!userId) throw new Error ("not found")
  return notes;
};

export const aggregateNotes = async (userId, title) => {
  const matchStage = {
    userId: new mongoose.Types.ObjectId(userId)
  };
  // optional search by title
  if (title) {
    matchStage.title = title;
  }
  const notes = await noteModel.aggregate([
    // match logged-in user
    { $match: matchStage },

    // join with users collection
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user"
      }
    },

    // unwind user array
    { $unwind: "$user" },

    // select required fields
    {
      $project: {
        title: 1,
        userId: 1,
        createdAt: 1,
        "user.name": 1,
        "user.email": 1
      }
    }

  ]);
  return notes;
};

export const deleteUserNotes = async (userId) => {
  const result = await noteModel.deleteMany({
    userId
  });
  if (result.deletedCount === 0)
    throw new Error("No notes found");

  return;
};