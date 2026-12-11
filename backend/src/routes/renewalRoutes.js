import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { listRenewals } from '../controllers/renewalController.js';
const router = Router();
router.get('/', authenticate, listRenewals);
export default router;
