import bcrypt from 'bcrypt'
import authModel from '../models/authModel.js'

function findByEmail(useremail) {
    // Case-insensitive matching also works for accounts created with mixed case.
    return authModel.findOne({ useremail }).collation({ locale: 'en', strength: 2 })
}

function profile(user) {
    const { _id, username, useremail, createdAt, updatedAt } = user
    return { _id, username, useremail, createdAt, updatedAt }
}

export const addingDatas = async (req, res) => {
    const { username, useremail, userpassword } = req.body || {}
    if (typeof username !== 'string' || !username.trim() ||
        typeof useremail !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(useremail.trim())) {
        return res.status(400).json({ msg: 'Enter your name and a valid email address.' })
    }
    if (typeof userpassword !== 'string' || userpassword.length < 8 || Buffer.byteLength(userpassword) > 72) {
        return res.status(400).json({ msg: 'Use at least 8 characters and at most 72 bytes for your password.' })
    }

    const duplicate = { msg: 'This email is already registered. Sign in instead.' }
    try {
        const email = useremail.trim().toLowerCase()
        if (await findByEmail(email)) {
            return res.status(409).json(duplicate)
        }
        await authModel.create({
            username: username.trim(),
            useremail: email,
            userpassword: await bcrypt.hash(userpassword, 10)
        })
        res.status(201).json({ msg: 'Account created. Sign in to continue.' })
    } catch (error) {
        if (error.code === 11000) return res.status(409).json(duplicate)
        res.status(500).json({ msg: 'Could not create your account. Try again.' })
    }
}

export const loginDatas = async (req, res) => {
    const { useremail, userpassword, remember } = req.body || {}
    if (typeof useremail !== 'string' || typeof userpassword !== 'string' || !userpassword) {
        return res.status(400).json({ msg: 'Enter your email and password.' })
    }

    const user = await findByEmail(useremail.trim())
    if (!user || !(await bcrypt.compare(userpassword, user.userpassword))) {
        return res.status(401).json({ msg: 'Incorrect email or password. Please try again.' })
    }

    req.session.regenerate((error) => {
        if (error) return res.status(500).json({ msg: 'Could not start your session.' })
        req.session.userId = user.id
        if (remember === true) req.session.cookie.maxAge = 30 * 24 * 60 * 60 * 1000
        req.session.save((error) => {
            if (error) return res.status(500).json({ msg: 'Could not save your session.' })
            res.json({ msg: 'Success', checkEmail: profile(user) })
        })
    })
}

export const currentUser = async (req, res) => {
    res.set('Cache-Control', 'no-store')
    const user = req.session.userId && await authModel.findById(req.session.userId)
    res.json({ checkEmail: user ? profile(user) : null })
}

export const logout = (req, res) => {
    req.session.destroy((error) => {
        if (error) return res.status(500).json({ msg: 'Could not sign out. Try again.' })
        res.clearCookie('alpine.sid')
        res.sendStatus(204)
    })
}
