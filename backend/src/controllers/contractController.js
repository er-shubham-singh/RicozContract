import path from 'node:path';
import { randomBytes } from 'node:crypto';
import Contract from '../models/Contract.js';
import User from '../models/User.js';
import Approval from '../models/Approval.js';
import { z } from 'zod';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/apiError.js';
import { writeAudit } from '../utils/audit.js';

const optionalDate = z.preprocess((value) => value === '' || value === null ? undefined : value, z.coerce.date().optional());
const contractSchema = z.object({
  name: z.string().trim().min(2).max(180),
  type: z.string().trim().max(100).optional(),
  description: z.string().max(5000).optional(),
  counterparty: z.string().trim().min(2).max(180),
  contractValue: z.coerce.number().min(0).default(0),
  currency: z.string().length(3).default('INR'),
  startDate: optionalDate,
  endDate: optionalDate,
  renewalDate: optionalDate,
  department: z.string().max(100).optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).default('medium')
});
const editableRoles = ['org_admin', 'employee', 'legal_manager'];
function orgId(req) { return req.user.organizationId?._id || req.user.organizationId; }
function contractNumber() { return `RC-${new Date().getFullYear()}-${randomBytes(6).toString('hex').toUpperCase()}`; }

export const listContracts = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
  const filter = { organizationId: orgId(req) };
  if (req.user.role === 'approver') {
    const assignedIds = await Approval.distinct('contractId', { organizationId: orgId(req), assignedTo: req.user._id });
    filter._id = { $in: assignedIds };
  }
  if (req.query.status && req.query.status !== 'all') filter.status = req.query.status;
  if (req.query.search) {
    const q = String(req.query.search).slice(0, 100);
    filter.$or = ['name', 'contractNumber', 'counterparty'].map((field) => ({ [field]: { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } }));
  }
  const [items, total] = await Promise.all([
    Contract.find(filter).select('-attachments.path').populate('ownerId', 'name email').sort({ updatedAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Contract.countDocuments(filter)
  ]);
  res.json({ success: true, contracts: items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
});

export const getContract = asyncHandler(async (req, res) => {
  const contract = await Contract.findOne({ _id: req.params.id, organizationId: orgId(req) }).populate('ownerId', 'name email').populate('createdBy', 'name email').lean();
  if (!contract) throw new ApiError(404, 'Contract not found.');
  if (req.user.role === 'approver' && !(await Approval.exists({ organizationId: orgId(req), contractId: contract._id, assignedTo: req.user._id }))) throw new ApiError(403, 'This contract is not assigned to you for review.');
  if (contract.attachments) contract.attachments = contract.attachments.map(({ path: hiddenPath, ...item }) => item);
  res.json({ success: true, contract });
});

export const createContract = asyncHandler(async (req, res) => {
  if (!editableRoles.includes(req.user.role)) throw new ApiError(403, 'Your role cannot create contracts.');
  const data = contractSchema.parse(req.body);
  if (data.startDate && data.endDate && data.endDate < data.startDate) throw new ApiError(400, 'End date cannot be earlier than start date.');
  const contract = await Contract.create({ ...data, contractNumber: contractNumber(), organizationId: orgId(req), ownerId: req.user._id, createdBy: req.user._id, status: 'draft' });
  await writeAudit(req, 'contract_created', 'Contract', contract._id, { contractNumber: contract.contractNumber });
  res.status(201).json({ success: true, contract });
});

export const updateContract = asyncHandler(async (req, res) => {
  if (!editableRoles.includes(req.user.role)) throw new ApiError(403, 'Your role cannot edit contracts.');
  const contract = await Contract.findOne({ _id: req.params.id, organizationId: orgId(req) });
  if (!contract) throw new ApiError(404, 'Contract not found.');
  if (req.user.role === 'employee' && contract.ownerId.toString() !== req.user._id.toString() && contract.createdBy.toString() !== req.user._id.toString()) throw new ApiError(403, 'Employees can only edit contracts they own or created.');
  if (['executed', 'active', 'expired', 'terminated', 'renewed'].includes(contract.status)) throw new ApiError(409, 'Executed or closed contracts cannot be edited. Create a new version or amendment instead.');
  const data = contractSchema.partial().parse(req.body);
  Object.assign(contract, data);
  if (contract.startDate && contract.endDate && contract.endDate < contract.startDate) throw new ApiError(400, 'End date cannot be earlier than start date.');
  await contract.save();
  await writeAudit(req, 'contract_updated', 'Contract', contract._id, { fields: Object.keys(data) });
  const safeContract = contract.toObject();
  safeContract.attachments = (safeContract.attachments || []).map(({ path: hiddenPath, ...item }) => item);
  res.json({ success: true, contract: safeContract });
});

export const deleteContract = asyncHandler(async (req, res) => {
  if (!['org_admin', 'legal_manager'].includes(req.user.role)) throw new ApiError(403, 'Only organization administrators or legal managers can delete contracts.');
  const contract = await Contract.findOne({ _id: req.params.id, organizationId: orgId(req) });
  if (!contract) throw new ApiError(404, 'Contract not found.');
  if (!['draft', 'in_negotiation', 'rejected'].includes(contract.status)) throw new ApiError(409, 'Only draft, negotiation, or rejected contracts can be deleted.');
  await Approval.deleteMany({ contractId: contract._id, organizationId: orgId(req) });
  await contract.deleteOne();
  await writeAudit(req, 'contract_deleted', 'Contract', contract._id, { contractNumber: contract.contractNumber });
  res.json({ success: true, message: 'Contract deleted.' });
});

export const submitContract = asyncHandler(async (req, res) => {
  if (!editableRoles.includes(req.user.role)) throw new ApiError(403, 'Your role cannot submit contracts.');
  const contract = await Contract.findOne({ _id: req.params.id, organizationId: orgId(req) });
  if (!contract) throw new ApiError(404, 'Contract not found.');
  if (req.user.role === 'employee' && contract.ownerId.toString() !== req.user._id.toString() && contract.createdBy.toString() !== req.user._id.toString()) throw new ApiError(403, 'Employees can only submit contracts they own or created.');
  if (!['draft', 'in_negotiation', 'rejected'].includes(contract.status)) throw new ApiError(409, 'This contract cannot be submitted from its current status.');
  let approvers = await User.find({ organizationId: orgId(req), role: { $in: ['org_admin', 'legal_manager'] }, isActive: true, _id: { $ne: req.user._id } }).select('_id');
  if (!approvers.length && ['org_admin', 'legal_manager'].includes(req.user.role)) approvers = [{ _id: req.user._id }];
  if (!approvers.length) throw new ApiError(409, 'No active legal manager or organization administrator is available to approve this contract.');
  await Approval.deleteMany({ contractId: contract._id, organizationId: orgId(req) });
  await Approval.insertMany(approvers.map((person) => ({ organizationId: orgId(req), contractId: contract._id, assignedTo: person._id })));
  contract.status = 'pending_approval';
  contract.submittedAt = new Date();
  await contract.save();
  await writeAudit(req, 'contract_submitted', 'Contract', contract._id, { approverCount: approvers.length });
  res.json({ success: true, contract, message: 'Contract submitted for approval.' });
});

export const uploadContractDocument = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'Choose a PDF or Word document (maximum 10 MB).');
  const contract = await Contract.findOne({ _id: req.params.id, organizationId: orgId(req) });
  if (!contract) { const fs = await import('node:fs/promises'); await fs.unlink(req.file.path).catch(() => {}); throw new ApiError(404, 'Contract not found.'); }
  if (req.user.role === 'employee' && contract.ownerId.toString() !== req.user._id.toString() && contract.createdBy.toString() !== req.user._id.toString()) { const fs = await import('node:fs/promises'); await fs.unlink(req.file.path).catch(() => {}); throw new ApiError(403, 'Employees can only upload to contracts they own or created.'); }
  contract.attachments.push({ originalName: path.basename(req.file.originalname), fileName: req.file.filename, mimeType: req.file.mimetype, size: req.file.size, path: req.file.path });
  await contract.save();
  await writeAudit(req, 'contract_document_uploaded', 'Contract', contract._id, { fileName: path.basename(req.file.originalname) });
  const attachment = contract.attachments.at(-1);
  res.status(201).json({ success: true, attachment: { originalName: attachment.originalName, fileName: attachment.fileName, mimeType: attachment.mimeType, size: attachment.size, uploadedAt: attachment.uploadedAt } });
});

export const downloadContractDocument = asyncHandler(async (req, res) => {
  const contract = await Contract.findOne({ _id: req.params.id, organizationId: orgId(req) });
  if (!contract) throw new ApiError(404, 'Contract not found.');
  if (req.user.role === 'approver' && !(await Approval.exists({ organizationId: orgId(req), contractId: contract._id, assignedTo: req.user._id }))) throw new ApiError(403, 'This contract is not assigned to you for review.');
  const attachment = contract.attachments.find((item) => item.fileName === req.params.fileName);
  if (!attachment) throw new ApiError(404, 'Document not found.');
  res.download(attachment.path, attachment.originalName);
});
