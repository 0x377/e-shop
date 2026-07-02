import { Request, Response } from "express";
import config from "../config";
import { emailRegex, passwordRegex } from "../utils/validate";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required ...",
      });
    }

    if (emailRegex.test(email) || passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message: "Email OR Password not match ...",
      });
    }

    console.log(`Email: ${email}, Password: ${password}`);

    return res.status(200).json({
      success: true,
      message: "User Founded ...",
      date: {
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
