import { User } from "../models";
import { comparePassword, hashPassword } from "../utils/hashPassword";
import { generateToken } from "../utils/generateToken";

export const register = async (
  email: string,
  password: string
) => {
  const existingUser = await User.findOne({
    where: { email },
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    email,
    password: hashedPassword,
  });

  const token = generateToken(user.id);

  return {
    token,
    user,
  };
};

export const login = async (
  email: string,
  password: string
) => {
  const user = await User.findOne({
    where: { email },
  });

  if (!user) {
    throw new Error("Incorrect data");
  }

  const isPasswordValid = await comparePassword(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new Error("Incorrect data");
  }

  const token = generateToken(user.id);

  return {
    token,
    user,
  };
};