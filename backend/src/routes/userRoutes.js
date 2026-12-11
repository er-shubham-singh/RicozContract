import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { createUser, listUsers } from '../controllers/userController.js';
const router = Router();
router.use(authenticate, authorize('org_admin', 'super_admin'));
router.get('/', listUsers);
router.post('/', createUser);
export default router;
