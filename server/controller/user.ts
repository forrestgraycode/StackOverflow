import express from 'express'

const router = express.Router();

router.get('/loginUser', async (req, res) => {
    res.send('Log in a User');
});

router.post('/registerUser', async (req, res) => {
    res.send('Register a User');
});

router.get('/profile/:uid', (req, res) => {
    res.send('User profile');
})

export default router