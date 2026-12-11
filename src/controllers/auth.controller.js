import userModel from "../models/user.model.js";
import crypt from "crypto";
import jwt from "jsonwebtoken";

import config from "../config/config.js";
import sessionModel from "../../models/session.model.js";
import { sendEmail } from "../services/email.service.js";
import otpModel from "../models/otp.model.js";
import { generateOtp, getOtp } from "../utils/utils.js";

export async function register(req, res) {
    const { username, email, password } = req.body;

    const isAlreadyRegistered = await userModel.findOne({
        $or: [{ username }, { email }]
    });

    if (isAlreadyRegistered) {
        return res.status(400).json({
            message: "User already registered"
        });
    }

    const hashedPassword = crypt.createHash("sha256").update(password).digest("hex");

    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    });

    const otp = generateOtp();
    const html = getOtp(otp);
    const otpHash = crypt.createHash("sha256").update(otp).digest("hex");

    await otpModel.create({
        email,
        user: user._id,
        otpHash
    });

    await sendEmail(email, "Your OTP Code", `Your OTP code is ${otp}`, html);

    return res.status(201).json({
        message: "User registered successfully",
        user: {
            username: user.username,
            email: user.email,
            verified: user.verified
        }
    });
}

export async function login(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }

    if (!user.verified) {
        return res.status(400).json({
            message: "Email is not verified."
        });
    }

    const hashedPassword = crypt.createHash("sha256").update(password).digest("hex");
    const isPasswordValid = user.password === hashedPassword;

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const refreshToken = jwt.sign({ id: user._id }, config.jwtSecret, {
        expiresIn: "7d"
    });

    const refreshTokenHash = crypt.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.create({
        user: user._id,
        refreshTokenHash,
        ip: req.ip,
        userAgent: req.headers["user-agent"]
    });

    const accessToken = jwt.sign(
        { id: user._id, sessionId: session._id },
        config.jwtSecret,
        { expiresIn: "15m" }
    );

    res.cookie("refresh_token", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    return res.status(200).json({
        message: "User logged in successfully",
        user: {
            username: user.username,
            email: user.email
        },
        accessToken
    });
}

export async function getMe(req, res) {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "No token provided"
        });
    }

    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await userModel.findById(decoded.id);

    return res.status(200).json({
        message: "User fetched successfully",
        user: {
            username: user.username,
            email: user.email
        }
    });
}

export async function refreshToken(req, res) {
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) {
        return res.status(401).json({
            message: "No refresh token provided"
        });
    }

    const decoded = jwt.verify(refreshToken, config.jwtSecret);

    const refreshTokenHash = crypt.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked: false
    });

    if (!session) {
        return res.status(401).json({
            message: "Invalid refresh token"
        });
    }

    const accessToken = jwt.sign(
        { id: decoded.id, sessionId: session._id },
        config.jwtSecret,
        { expiresIn: "15m" }
    );

    const newRefreshToken = jwt.sign({ id: decoded.id }, config.jwtSecret, {
        expiresIn: "7d"
    });

    session.refreshTokenHash = crypt.createHash("sha256").update(newRefreshToken).digest("hex");
    await session.save();

    res.cookie("refresh_token", newRefreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    return res.status(200).json({
        message: "Token refreshed successfully",
        accessToken
    });
}

export async function logout(req, res) {
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) {
        return res.status(400).json({
            message: "No refresh token provided"
        });
    }

    const refreshTokenHash = crypt.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked: false
    });

    if (!session) {
        return res.status(400).json({
            message: "Invalid refresh token"
        });
    }

    session.revoked = true;
    await session.save();

    res.clearCookie("refresh_token");

    return res.status(200).json({
        message: "Logged out successfully"
    });
}

export async function logout_all(req, res) {
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) {
        return res.status(400).json({
            message: "No refresh token provided"
        });
    }

    const decoded = jwt.verify(refreshToken, config.jwtSecret);

    await sessionModel.updateMany(
        { user: decoded.id, revoked: false },
        { revoked: true }
    );

    res.clearCookie("refresh_token");

    return res.status(200).json({
        message: "Logged out from all sessions successfully"
    });
}

export async function verifyEmail(req, res) {
    const { email, otp } = req.body;

    if (!email || !otp) {
        return res.status(400).json({
            message: "Email and OTP required"
        });
    }

    const otpHash = crypt.createHash("sha256").update(String(otp)).digest("hex");

    const otpDoc = await otpModel.findOne({
        email,
        otpHash
    });

    if (!otpDoc) {
        return res.status(400).json({
            message: "Invalid OTP"
        });
    }

    const user = await userModel.findByIdAndUpdate(
        otpDoc.user,
        { verified: true },
        { new: true }
    );

    await otpModel.deleteMany({ user: otpDoc.user });

    await sendEmail(
        user.email,
        "Welcome to our app",
        "Thank you for registering",
        "<h1>Welcome to our app</h1><p>Thank you for registering</p>"
    );

    return res.status(200).json({
        message: "Email verified successfully",
        user: {
            username: user.username,
            email: user.email,
            verified: user.verified
        }
    });
}