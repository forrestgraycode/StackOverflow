import express from 'express'

const router = express.Router();

router.post('/addAnswer', async (req, res) => {
    res.send('Add an answer');
})

export default router
