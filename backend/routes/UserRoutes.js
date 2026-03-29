import express from 'express';
import {createUser,getUser,logoutUser,loginUser,requestPasswordReset,resetPassword
    ,getUserDetials, updatePassword ,updateProfile} from '../Controller/UserController.js';
import { roleBaseAuth, verifyUserAuth } from '../util/userAuth.js';
import multer from 'multer';
const router = express.Router()
const upload = multer();

router.post("/register", upload.single("avatar"), createUser);

router.post('/login',loginUser)
router.get('/get',verifyUserAuth,roleBaseAuth("admin"),getUser)
router.get('/logout',logoutUser)
router.post('/password/forgot',requestPasswordReset)
router.post('/reset/:token',resetPassword)
router.get('/profile',verifyUserAuth, getUserDetials)
router.put('/password/update',verifyUserAuth, updatePassword)
router.put('/profile/update',verifyUserAuth, updateProfile)

export default router;