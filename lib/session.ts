import { SessionOptions } from "iron-session";

export interface SessionData {
  adminId?: string;
  adminEmail?: string;
  isLoggedIn?: boolean;
}

const secret = process.env.SESSION_SECRET;
if (!secret || secret.length < 32) {
  throw new Error("SESSION_SECRET env var must be set and at least 32 characters.");
}

export const sessionOptions: SessionOptions = {
  password: secret,
  cookieName: "neeva-admin-session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  },
};
