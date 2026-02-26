import { Router } from "express";
import { signup, login, updateUser, deleteUser , getUser } from "./user.service.js";

import { auth } from "../../middleware/auth.middleware.js";


const router = Router();

router.post("/signup", async (req, res) => {
  try {
     const result = await signup(req.body);

    return res.status(201).json({
      message: "User added successfully",
      result
    });
  } catch (error) {
    return res.status(409).json({
      message: error.message
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const token = await login(req.body);
    res.json({ message: "Login successful", token });
  }catch (error) {
    return res.status(404).json({
      message: error.message
    });
  }
});

router.patch("/usersUpdate", auth, async (req, res) => {
  try {
    
    const result = await updateUser(req.userId, req.body);
    res.json({ message: "user Updated" });
  } 

   catch (error) {
    return res.status(400).json(
    {message: error.message})
  
  }
}); 

router.delete("/delete-user", auth, async (req, res) => {
  try {
    const result = await deleteUser(req.user.userId);
    return res.status(200).json({
      message: "User deleted"
    });

  } catch (error) {
    if (error.message === "User not found") {
      return res.status(404).json({
        message: error.message
      });
    }

    return res.status(400).json({
      message: error.message
    });
  }
});

router.get("/get-user",auth, async (req,res)=>{
  try {
    const result = await getUser(req.user.userId);
    return res.status(200).json({
      message: "User data fetched successfully",
      result
    });

  } catch (error) {
    if (error.message === "User not found") {
      return res.status(404).json({
        message: error.message
      });
    }

    return res.status(400).json({
      message: error.message
    });
  }
})

export default router;
