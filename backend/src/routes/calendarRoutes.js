import express from 'express';
import { getCalendarEvents, createCalendarEvent, updateCalendarEvent, deleteCalendarEvent } from '../controllers/calendarController.js';

const router = express.Router();

router.route('/').get(getCalendarEvents).post(createCalendarEvent);
router.route('/:id').put(updateCalendarEvent).delete(deleteCalendarEvent);

export default router;
