
import express from 'express';
import { roleBaseAuth, verifyUserAuth } from '../util/userAuth.js';
import { createOrdr,getSingleOrder ,getAllUserOrder,AllOrder,updateOrderStatus,deleteOrder} from '../Controller/OrderController.js';

const router = express.Router()

router.post('/create',verifyUserAuth,createOrdr);
router.get('/getorder/:id',verifyUserAuth,getSingleOrder);
router.get('/user/orders',verifyUserAuth,getAllUserOrder);
router.get('/admin/allorder',verifyUserAuth,roleBaseAuth("admin"),AllOrder);
router.put('/admin/updateorder/:id',verifyUserAuth,roleBaseAuth("admin"),updateOrderStatus);
router.delete('/admin/deleteorder/:id',verifyUserAuth,roleBaseAuth("admin"),deleteOrder);

export default router;