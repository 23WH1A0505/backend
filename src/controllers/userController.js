const User = require('../models/User')

// Add User
const addUser = async (req, res) => {
    console.log("BODY RECEIVED:", req.body)

    const username = req.body?.username ?? req.body?.email
    const { password } = req.body || {}

    if (!username || !password) {
        return res.status(400).json({
            message: 'username and password are required'
        })
    }

    try {
        const existingUser = await User.findOne({ username })

        if (existingUser) {
            return res.status(409).json({
                message: 'Username already exists'
            })
        }

        const user = new User({
            username,
            password
        })

        await user.save()

        res.status(201).json({
            message: 'User registered successfully',
            user
        })

    } catch (err) {
        console.log("SAVE ERROR:", err)

        res.status(500).json({
            message: err.message
        })
    }
}

// Get All Users
const getUser = async (req, res) => {
    try {
        const users = await User.find()
        res.status(200).json(users)
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

// Get User By ID
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json(user)
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

// Update User
const updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json(user)
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

// Delete User
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json({
            message: 'User deleted successfully'
        })
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

module.exports = {
    addUser,
    getUser,
    getUserById,
    updateUser,
    deleteUser
}