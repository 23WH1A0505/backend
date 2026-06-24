const express = require('express')

const {
    addUser,
    getUser,
    getUserById,
    updateUser,
    deleteUser
} = require('../controllers/userController')

const router = express.Router()

router.post('/user', addUser)
router.get('/user', getUser)
router.get('/user/:id', getUserById)
router.put('/user/:id', updateUser)
router.delete('/user/:id', deleteUser)

module.exports = router