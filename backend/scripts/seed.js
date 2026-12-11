import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from '../src/config/db.js';
import Organization from '../src/models/Organization.js';
import User from '../src/models/User.js';
import Contract from '../src/models/Contract.js';
import { hashPassword } from '../src/services/authService.js';

await connectDatabase();
const organization = await Organization.findOneAndUpdate(
  { slug: 'demo-organization' },
  { name: 'Demo Organization', slug: 'demo-organization', plan: 'professional', status: 'active' },
  { upsert: true, new: true, setDefaultsOnInsert: true }
);
const email = 'admin@ricozcontract.local';
let admin = await User.findOne({ email });
if (!admin) admin = await User.create({ name: 'Demo Admin', email, passwordHash: await hashPassword('ChangeMe123!'), role: 'org_admin', organizationId: organization._id });
const legalEmail = 'legal@ricozcontract.local';
let legal = await User.findOne({ email: legalEmail });
if (!legal) legal = await User.create({ name: 'Legal Manager', email: legalEmail, passwordHash: await hashPassword('ChangeMe123!'), role: 'legal_manager', organizationId: organization._id });
const existing = await Contract.countDocuments({ organizationId: organization._id });
if (!existing) {
  const now = new Date();
  const inDays = (days) => new Date(now.getTime() + days * 86400000);
  await Contract.insertMany([
    { contractNumber: 'RC-2026-DEMO01', name: 'IT Services Agreement', type: 'Services Agreement', organizationId: organization._id, counterparty: 'Northstar Systems', contractValue: 1200000, currency: 'INR', startDate: inDays(-20), endDate: inDays(350), renewalDate: inDays(320), department: 'Technology', priority: 'high', status: 'active', ownerId: admin._id, createdBy: admin._id },
    { contractNumber: 'RC-2026-DEMO02', name: 'Marketing Services Contract', type: 'Marketing', organizationId: organization._id, counterparty: 'Brightline Media', contractValue: 450000, currency: 'INR', startDate: inDays(-12), endDate: inDays(18), renewalDate: inDays(18), department: 'Marketing', priority: 'medium', status: 'active', ownerId: admin._id, createdBy: admin._id },
    { contractNumber: 'RC-2026-DEMO03', name: 'Software Licensing Agreement', type: 'License', organizationId: organization._id, counterparty: 'CloudAxis Inc.', contractValue: 850000, currency: 'INR', startDate: inDays(-5), endDate: inDays(55), renewalDate: inDays(55), department: 'Technology', priority: 'high', status: 'in_negotiation', ownerId: legal._id, createdBy: legal._id },
    { contractNumber: 'RC-2026-DEMO04', name: 'Office Lease Agreement', type: 'Lease', organizationId: organization._id, counterparty: 'Greenfield Properties', contractValue: 2400000, currency: 'INR', startDate: inDays(0), endDate: inDays(500), department: 'Operations', priority: 'medium', status: 'draft', ownerId: admin._id, createdBy: admin._id },
    { contractNumber: 'RC-2026-DEMO05', name: 'Enterprise Supply Contract', type: 'Supply', organizationId: organization._id, counterparty: 'Vertex Digital', contractValue: 980000, currency: 'INR', startDate: inDays(-2), endDate: inDays(720), department: 'Procurement', priority: 'critical', status: 'executed', ownerId: legal._id, createdBy: legal._id }
  ]);
}
console.log('Seed completed. Demo credentials: admin@ricozcontract.local / ChangeMe123!');
await mongoose.disconnect();
