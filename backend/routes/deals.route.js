import express from 'express'; 
import { createDeal, getDeals, updateDeal, deleteDeal, getDealById } from '../controllers/deals.controller.js';

const router = express.Router();

router.post('/create', createDeal);
router.get('/get', getDeals);
router.put('/update/:id', updateDeal);
router.delete('/delete/:id', deleteDeal);
router.get('/get/:id', getDealById);

export default router;