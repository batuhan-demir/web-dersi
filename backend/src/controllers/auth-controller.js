import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { User } from "../models/user-model.js";

const LOGIN_FAILED = "Invalid email or password";

function badRequest(res, message) {
  return res.status(400).json({ error: { message } });
}

function unauthorized(res, message = "Unauthorized") {
  return res.status(401).json({ error: { message } });
}

function normalizeEmail(email) {
  return String(email).toLowerCase().trim();
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};

    if (!name || !email || !password) {
      return badRequest(res, "name, email and password are required");
    }

    if (typeof password !== "string" || password.length < 6) {
      return badRequest(res, "password must be at least 6 characters");
    }

    const existing = await User.findOne({ email: normalizeEmail(email) });

    if (existing) {
      return res.status(409).json({ error: { message: "Email is already registered" } });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });

    res.status(201).json(user);
  } catch (error) {
    if (error.name === "ValidationError") {
      return badRequest(res, error.message);
    }

    if (error.code === 11000) {
      return res.status(409).json({ error: { message: "Email is already registered" } });
    }

    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
      return badRequest(res, "email and password are required");
    }

    const user = await User.findOne({ email: normalizeEmail(email) });

    if (!user) {
      return unauthorized(res, LOGIN_FAILED);
    }

    const matches = await bcrypt.compare(password, user.passwordHash);

    if (!matches) {
      return unauthorized(res, LOGIN_FAILED);
    }

    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    });

    res.json({ token, user });
  } catch (error) {
    next(error);
  }
}

export async function me(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.user.id)) {
      return unauthorized(res);
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return unauthorized(res);
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
}
