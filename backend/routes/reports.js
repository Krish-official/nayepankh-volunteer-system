import express from 'express';
import {
  getDashboardStats,
  getVolunteerGrowth,
  getEventCategories,
  getTopVolunteers
} from '../controllers/reportController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/stats', getDashboardStats);
router.get('/volunteer-growth', getVolunteerGrowth);
router.get('/event-categories', getEventCategories);
router.get('/top-volunteers', getTopVolunteers);

export default router;