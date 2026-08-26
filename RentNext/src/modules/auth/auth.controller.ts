import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { authService } from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";
import { JwtPayload, SignOptions } from "jsonwebtoken";
import config from "../../config/index.js";
import { jwtUtils } from "../../utils/jwt";

const loginUser = catchAsync(async(req: Request,res: Response, next: NextFunction) =>{
    const payload = req.body;

    const {accessToken,refreshToken} = await authService.loginUser(payload);

    const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "none" as const,
        path: "/",
    };

    res.cookie("accessToken", accessToken, {
        ...cookieOptions,
        maxAge: 1000 * 60 * 60 * 24, // 24 hour
    });

    res.cookie("refreshToken", refreshToken, {
        ...cookieOptions,
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 day
    });

    sendResponse(res,{
        success: true,
        statusCode: httpStatus.OK,
        message: "User login successfully",
        data: {accessToken,refreshToken}
    });
});

const createUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const payload = req.body;

    const user = await authService.createUserIntoDB(payload);

    // res.status(httpStatus.CREATED).json({
    //   success: true,
    //   statusCode: httpStatus.CREATED,
    //   message: "User registered successfully",
    //   data: {
    //     user,
    //   },
    // });
    sendResponse(res,{
        success:true,
        statusCode: httpStatus.CREATED,
        message: "User registered successfully",
        data: {user}
    })
  },
);

// const createUser = async (req: Request,res: Response) =>{
//     try {
//         const payload = req.body;

//     const user = await userService.createUserIntoDB(payload)

//     res.status(httpStatus.CREATED).json({
//         success : true,
//         statusCode: httpStatus.CREATED,
//         message: "User registered successfully",
//         data:{
//             user
//         }
//     })
//     } catch (error) {
//         console.log(error);
//         res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
//             success: false,
//             statusCode: httpStatus.INTERNAL_SERVER_ERROR,
//             message: "Failed to register user",
//             error: (error as Error).message
//         })
//     }
// }


const refreshAccessToken = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      throw new Error("Refresh token not found!");
    }

    const verifiedRefreshToken = jwtUtils.verifyToken(
      refreshToken,
      config.jwt_refresh_secret
    );

    if (!verifiedRefreshToken.success) {
      throw new Error(verifiedRefreshToken.error);
    }

    const { id, name, email, role } = verifiedRefreshToken.data as JwtPayload;

    const newAccessToken = jwtUtils.createToken(
      { id, name, email, role },
      config.jwt_access_secret,
      config.jwt_access_expires_in as SignOptions
    );

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none" as const,
      path: "/",
      maxAge: 1000 * 60 * 60 * 24, // 24 hour
    };

    res.cookie("accessToken", newAccessToken, cookieOptions);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "Access token refreshed successfully",
      data: { accessToken: newAccessToken },
    });
  }
);

const getMyProfile = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const profile = await authService.getMyProfileFromDB(req.user?.id as string);

    sendResponse(res,{
        success:true,
        statusCode: httpStatus.OK,
        message: "User Profile Show Successfully",
        data: {profile}
    });
  },
);

export const authController = {
    createUser,
    loginUser,
    refreshAccessToken,
    getMyProfile
};
