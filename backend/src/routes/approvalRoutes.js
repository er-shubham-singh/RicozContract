import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { decideApproval, listApprovals } from '../controllers/approvalController.js';

const router = Router();
router.use(authenticate);
router.get('/', listApprovals);
router.post('/:id/decision', authorize('org_admin', 'legal_manager', 'approver'), decideApproval);
export default router;
