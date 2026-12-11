import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { listNotifications, markNotificationRead } from '../controllers/notificationController.js';
const router = Router();
router.use(authenticate);
router.get('/', listNotifications);
router.patch('/:id/read', markNotificationRead);
export default router;
