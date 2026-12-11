import router from "express";
import * as authController from "../controllers/auth.controller.js";


const authRouter=router();


//POST /API/AUTH/REGISTER

authRouter.post("/register",authController.register)

// GET  /api/auth/login


authRouter.post("/login",authController.login)




authRouter.get("/get-me",authController.getMe)

 
//POST /api/auth/refresh_token

authRouter.get("/refresh_token",authController.refreshToken)

//GET /api/auth/logout
 authRouter.get("/logout",authController.logout)

 // get /api/auth/logout_all
 authRouter.get("/logout_all",authController.logout_all)

 // get /api/auth/verify_otp

authRouter.post("/verify_email",authController.verifyEmail)

export default authRouter;