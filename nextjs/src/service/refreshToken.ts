"use server"

import { cookies } from "next/headers";

export const getNewAccessToken = async () => {
    const cookieStore = await cookies();

    const refreshToken = cookieStore.get("refreshToken")?.value || null;

    if(!refreshToken){
        // throw new Error("User Not Logged In!");

        return {
            success : false,
            message : "Refresh token not found!"
        }
    }

    const BACKEND_URL = process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

    const res = await fetch(`${BACKEND_URL}/api/auth/refresh-token`, {
        method: "POST",
        headers : {
            Cookie : `refreshToken=${refreshToken}`
        },
        cache : "no-cache",
    });

    const result = await res.json();


    return result
}