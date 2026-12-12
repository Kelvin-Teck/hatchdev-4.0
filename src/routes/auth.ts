import { Request, Response, Router } from "express";
import jwt from "jsonwebtoken";
import User from "../models/user";
import bcrypt from "bcrypt";

const router = Router();

router.post("/register", async (req: Request, res: Response) => {
  const { firstName, lastName, phoneNumber, email, password } = req.body;

  if (!firstName || !lastName || !phoneNumber || !password) {
    return res.status(403).json({ message: "Fill in all fields." });
  }

  if (password.length < 8) {
    return res
      .status(403)
      .json({ message: "password must be at least 8 characters" });
  }

  const user = await User.findOne({ where: { email: email } });

  if (user) {
    return res.status(403).json({ message: "This user already exist" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    firstName,
    lastName,
    email,
    phoneNumber,
    password: hashedPassword,
  };

  await User.create(newUser);

  return res.status(201).json({ message: "user created successfully" });
});

router.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });

  if (!user) {
    res.status(401).json({ message: "user does not exist" });
    return;
  }

  const passwordCheck = await bcrypt.compare(
    password,
    user.dataValues.password,
  );

  if (!passwordCheck) {
    res.status(401).json({ message: "password incorrect" });
    return;
  }

  const token = jwt.sign(
    { id: user.dataValues.id, email: user.dataValues.email , phoneNumber: user.dataValues.phoneNumber },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "1h",
    },
  );
  return res.status(200).json({ user: user, token });
});

export default router;
