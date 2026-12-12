import { Router } from "express";
import User from "../models/user.js";

const router = Router();

// Express 5 forwards rejected promises to the error handler automatically.
router.get("/", async (_req, res) => {
  const users = await User.findAll({ attributes: { exclude: ["password"] } });
  res
    .status(200)
    .json({ message: "Users retrieved successfully", data: users });
});

router.get("/:id", async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ["password"] },
  });
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.status(200).json({ message: "User retrieved successfully", data: user });
});

export default router;
