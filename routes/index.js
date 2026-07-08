//import express
const express = require('express')

//init express router
const router = express.Router();

//import verifyToken
const verifyToken = require('../middlewares/auth');

//import register controller
const registerController = require('../controllers/RegisterController');

// controller
const loginController = require('../controllers/LoginController');
const userController = require('../controllers/UserController');
const kategoriController = require('../controllers/KategoriController');

//import validate register and login
const { validateRegister, validateLogin } = require('../utils/validators/auth');

//import validate user
const { validateUser } = require('../utils/validators/user');


//define route for register
router.post('/register', validateRegister, registerController.register);

//define route for login
router.post('/login', validateLogin, loginController.login);

//define route for user
router.get('/admin/users', verifyToken, userController.findUsers);
router.post('/admin/users', verifyToken, validateUser, userController.createUser);
router.get('/admin/users/:id', verifyToken, userController.findUserById);
router.put('/admin/users/:id', verifyToken, validateUser, userController.updateUser);
router.delete('/admin/users/:id', verifyToken, userController.deleteUser);

// === TAMBAHAN: Define Route For Kategori (Tanpa verifyToken) ===
router.get('/admin/kategori', kategoriController.findCategories);
router.post('/admin/kategori', kategoriController.createCategory);
router.get('/admin/kategori/:id', kategoriController.findCategoryById);
router.put('/admin/kategori/:id', kategoriController.updateCategory);
router.delete('/admin/kategori/:id', kategoriController.deleteCategory);

//export router
module.exports = router
