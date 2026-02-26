import { Router } from "express";
import { createNote , getUserNotes , updateNote ,
     replaceNote , updateAllNotesTitle, deleteNote ,
      getPaginatedNotes , getNoteById , getNoteByContent , getNotesWithUser , aggregateNotes,
      deleteUserNotes} from "./note.service.js";

import { auth } from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/create-note", auth, async (req, res) => {
  const result = await createNote(
    req.body,
    req.user.userId
  );
  res.json(result);
});

router.get("/", auth, async (req, res) => {
  const result = await getUserNotes(
    req.user.userId
  );
  res.json(result);
});

router.patch("/update-note/:noteId", auth, async (req, res) => {
  try {
    const result = await updateNote(
      req.params.noteId,
      req.user.userId,
      req.body
    );

    return res.status(200).json({
      message: "updated",
      note: result
    });

  } catch (error) {
    if (error.message === "Note not found")
      return res.status(404).json({ message: error.message });

    if (error.message === "You are not the owner")
      return res.status(403).json({ message: error.message });

    return res.status(400).json({ message: error.message });
  }
});

router.patch("/notes/all", auth, async (req, res) => {
  try {
    const result = await updateAllNotesTitle(
      req.user.userId,
      req.body.title
    );
    return res.status(200).json({
      message: "All notes updated",
      result
    });

  } catch (error) {
    if (error.message === "No note found")
      return res.status(404).json({ message: error.message });
    return res.status(400).json({ message: error.message });
  }
});


router.put("/replace/:noteId", auth, async (req, res) => {
  try {
    const result = await replaceNote(
      req.params.noteId,
      req.user.userId,
      req.body
    );
    return res.status(200).json({
      message: "updated",
      note: result
    });
  } catch (error) {
    if (error.message === "Note not found")
      return res.status(404).json({ message: error.message });

    if (error.message === "You are not the owner")
      return res.status(403).json({ message: error.message });

    return res.status(400).json({ message: error.message });
  }
});

router.delete("/delete-note/:noteId", auth ,async (req , res)=> {
    try {
     const result = await deleteNote(
       req.params.noteId,
       req.user.userId,
     );
     return res.json({
        message:"Note Deleted successfully"
        ,note : result});
    } catch (error) {
         if (error.message === "Note not found")
      return res.status(404).json({ message: error.message });

           if (error.message === "You are not the owner")
      return res.status(403).json({ message: error.message });

    return res.status(400).json({ message: error.message });
    }
});

router.get("/paginate-sort", auth, async (req, res) => {
  try {
    const { page = 1, limit = 2 } = req.query;
    const result = await getPaginatedNotes(
      req.user.userId,
      page,
      limit
    );
    return res.status(200).json({
      message: "Notes fetched successfully",
      result
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
});

router.get("/get-notes/:noteId", auth, async (req, res) => {
  try {
    const result = await getNoteById(
      req.params.noteId,
      req.user.userId
    );
    return res.json(result);

  } catch (error) {
    if (error.message === "Note not found")
      return res.status(404).json({ message: error.message });
    if (error.message === "You are not the owner")
      return res.status(403).json({ message: error.message });

    return res.status(400).json({ message: error.message });
  }
});

router.get("/note-by-content", auth, async (req, res) => {
  try {
    const result = await getNoteByContent(
      req.query.content,
      req.user.userId
    );
    return res.json(result);

  } catch (error) {
    if (error.message === "No note found")
      return res.status(404).json({ message: error.message });

    return res.status(400).json({ message: error.message });
  }
});

router.get("/note-with-user", auth, async (req, res) => {
  try {
    const result = await getNotesWithUser(req.user.userId);
    return res.json(result);

  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.get("/aggregate", auth, async (req, res) => {
  try {
    const result = await aggregateNotes(
      req.user.userId,
      req.query.title
    );
    return res.json(result);

  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.delete("/delete-all-notes", auth, async (req, res) => {
  try {
    await deleteUserNotes(req.user.userId);
    return res.json({
      message: "Notes Deleted"
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

export default router;