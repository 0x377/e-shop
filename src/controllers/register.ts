import { Request, Response } from "express";
import config from "../config";

export const register = async (req: Request, res: Response) => {
  try {
    const { fullname, username, email, password } = req.body;

    if (!fullname || !username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    console.log(
      `Fullname: ${fullname}, Username: ${username}, Email: ${email}, Password: ${password}`,
    );

    return res.status(200).json({
      success: true,
      message: "User Founded ...",
      date: {
        fullname,
        username,
        email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error ...",
      error: config.app.env === "development" ? error : undefined,
    });
  }
};
