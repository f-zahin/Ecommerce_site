import express from 'express'
import { createProduct ,getProducts,updateProduct,deleteProduct,getSingleProduct
    ,getAllProducts,getSingleUser,changingUserRole,deleteUser,
    createReviewsForProduct,getReviews,deleteReviews} from '../Controller/productController.js'

import { verifyUserAuth ,roleBaseAuth,} from '../util/userAuth.js'
const router = express.Router()

router.post('/add',verifyUserAuth,roleBaseAuth("admin"),createProduct)
router.get('/products',getProducts)
router.put('/product/:id',verifyUserAuth,roleBaseAuth("admin"),updateProduct)
router.delete('/product/:id',verifyUserAuth,roleBaseAuth("admin"),deleteProduct)
router.get('/product/:id',getSingleProduct)
router.get('/products',verifyUserAuth,roleBaseAuth("admin"),getAllProducts)
router.get('/getsingleuser/:id',verifyUserAuth,roleBaseAuth("admin"),getSingleUser)
router.put('/user/changingrole/:id',verifyUserAuth,roleBaseAuth("admin"),changingUserRole)
router.delete('/user/delete/:id',verifyUserAuth,roleBaseAuth("admin"),deleteUser)
router.put('/review',verifyUserAuth,createReviewsForProduct)
router.get('/reviews',verifyUserAuth,getReviews)
router.delete('/reviews',verifyUserAuth,deleteReviews)

export default router