import express from 'express';
import { 
  getLeads, 
  createLead, 
  updateLead, 
  deleteLead, 
  getMyLeads 
} from '../controllers/leadController.js';
import { authMiddleware } from '../middlewares/auth.middleware.js'; // Use authMiddleware here

const router = express.Router();

// Use authMiddleware so req.user exists
router.get('/my-leads', authMiddleware, getMyLeads);

router.route('/').get(getLeads).post(createLead);
router.route('/:id').put(updateLead).delete(deleteLead);

export default router;