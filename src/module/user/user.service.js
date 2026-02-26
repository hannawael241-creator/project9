import { userModel } from "../../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signup = async (body) => {

    const checkEmailExist = await userModel.findOne({ email: body.email });
    if (checkEmailExist) throw new Error("Email already exists"); 

    const hash = bcrypt.hashSync(body.password, 8);

    return await userModel.create({
        ...body, 
        password: hash
    });
};

export const login = async (body) => {

    const userVerify = await userModel.findOne({ email: body.email });
    if (!userVerify) throw new Error("Invalid email or password");

    const userMatch = bcrypt.compareSync(body.password, userVerify.password);
    if (!userMatch) throw new Error("Invalid email or password");

    const token = jwt.sign(
        { userId: userVerify._id },
        "secretKey",
        { expiresIn: "1h" }
    );

    return token;
};

export const updateUser = async (userId, body) => {

    if (body.email) {
        const check = await userModel.findOne({ email: body.email });
        if (check) throw new Error("Email already exists");
    }

    return await userModel.findByIdAndUpdate(userId, body, { new: true });
};


export const deleteUser = async (userId) => {
  const user = await userModel.findById(userId);
  if (!user) throw new Error("User not found");

  await user.deleteOne();

  return user;
};

export const getUser = async (userId) => {
  const user = await userModel.findById(userId)
    .select("-password");   

  if (!user) throw new Error("User not found");

  return user;
};