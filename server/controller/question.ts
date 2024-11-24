import express from 'express'

const router = express.Router();

router.post('/addQuestion', async (req, res) => {
    res.send('Add a Question');
})

router.get('/getQuestion', (req, res) => {
    res.send('Get a Question');
})

router.get('/getQuestionById/:qid', async (req, res) => {
    res.send('Get a Question by ID');
})

export default router