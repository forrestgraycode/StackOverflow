import express from 'express'

const router = express.Router();

router.get('/getTagsWithQuestionNumber', async (req, res) => {
    res.send('Get tags with question count');
})

export default router