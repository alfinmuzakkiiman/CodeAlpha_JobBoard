import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { Role } from "../../generated/prisma/client";

type JwtPayLoad ={
    sub: string;
    role: Role;
};

export function  authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    const authorization = req.headers.authorization;

    if (!authorization) {
        return res.status(401).json({
            message: "Authentication required",
        });
    }

    const [scheme, token] = authorization.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({
            message: "Invalid authorization header",
        });
    }

    try{
        const payload = jwt .verify(
            token,
            process.env.JWT_SECRET!,
        ) as JwtPayLoad;

        if (!payload.sub || !payload.role) {
            return res.status(401).json({
                message: "Invalid token payload",
            });
        }

        req.user = {
            id: payload .sub,
            role: payload.role,
        };

        next();
    } catch {
        return res.status(401).json({
            message: "Invalid or expired token",
        });
    }
}