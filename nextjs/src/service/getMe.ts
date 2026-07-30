"use server"

import { cookies } from "next/headers"

export const getMe = async () =>{
    const cookieStore = await cookies();

    let accessToken = cookieStore.get("accessToken")?.value;
    const refreshToken = cookieStore.get("refreshToken")?.value;

    const BACKEND_URL = process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

    if(!accessToken && refreshToken){
        const refreshRes = await fetch(`${BACKEND_URL}/api/auth/refresh-token`, {
            method: "POST",
            headers: {
                Cookie: `refreshToken=${refreshToken}`,
            },
            cache: "no-store",
        });

        if (refreshRes.ok) {
            const refreshData = await refreshRes.json();
            if (refreshData.success && refreshData.data?.accessToken) {
                accessToken = refreshData.data.accessToken;
            }
        }
    }

    if(!accessToken){
        return{
            success : false,
            message : "user not logged in"
        }
    }

    const res = await fetch(`${BACKEND_URL}/api/auth/me`,{
        headers:{
            cookie : `accessToken=${accessToken}`
        },
        cache : "no-store"
    });

    if (!res.ok) {
        return {
            success: false,
            message: "Unable to load profile"
        };
    }

    return res.json();
}