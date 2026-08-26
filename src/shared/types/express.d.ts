import type { Role } from "express";
import { string } from "zod";

declare global {
    namespace Express {
        interface Request{
            user?: {
                id: string
                role: Role

            };
        }

    }
}

export {};