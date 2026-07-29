"use server"

import { cookies } from "next/headers"

export const getMe = async () =>{
    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value;

    if(!accessToken){
        return{
            success : false,
            message : "user not logged in"
        }
    }

    const BACKEND_URL = process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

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