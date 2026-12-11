import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { uploadDocument } from '../middleware/upload.js';
import { createContract, deleteContract, downloadContractDocument, getContract, listContracts, submitContract, updateContract, uploadContractDocument } from '../controllers/contractController.js';

const router = Router();
router.use(authenticate);
router.get('/', listContracts);
router.post('/', createContract);
router.get('/:id', getContract);
router.put('/:id', updateContract);
router.delete('/:id', deleteContract);
router.post('/:id/submit', submitContract);
router.post('/:id/documents', uploadDocument, uploadContractDocument);
router.get('/:id/documents/:fileName', downloadContractDocument);
export default router;
