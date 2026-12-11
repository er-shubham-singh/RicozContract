'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SiteNav from '../../components/SiteNav';
import {
  AnimatedCheckCircleIcon,
  AnimatedLockIcon,
  AnimatedShieldIcon,
  AnimatedSparklesIcon
} from '../../components/AnimatedIcons';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 20 } }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const securityPoints = [
  {
    title: 'Role-based permissions',
    text: 'Grant access by role—admin, legal manager, approver, or employee—so users only see what they are authorized to handle.'
  },
  {
    title: 'Organization workspaces',
    text: 'Contract data is scoped to your organization. Teams cannot access records outside their workspace boundary.'
  },
  {
    title: 'Activity history',
    text: 'Every create, edit, approve, and download action is logged with timestamps for full audit traceability.'
  },
  {
    title: 'Secure authentication',
    text: 'HTTP-only JWT cookie authentication with organization-scoped sessions and role-based route guards.'
  },
  {
    title: 'Access-controlled downloads',
    text: 'Attachments are served through authenticated, signed endpoints with CORS allow-lists and origin guards.'
  },
  {
    title: 'Audit-ready records',
    text: 'Maintain a complete history of contract changes, approvals, and renewals for compliance and review.'
  }
];

export default function SecurityPage() {
  return (
    <>
      <SiteNav />
      <main className="inner-page">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">
              <AnimatedShieldIcon size={13} /> DESIGNED WITH CONTROL IN MIND
            </div>
            <h1>
              Security you can <span>trust your contracts to.</span>
            </h1>
            <p>
              RicozContract is built for organizations that handle sensitive agreements. Role-aware access, organization-scoped data separation, and activity history provide a strong foundation for responsible contract operations.
            </p>
          </div>

          <div className="feature-grid">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="security-card"
            >
              <div className="security-orb">
                <AnimatedLockIcon size={34} />
              </div>
              <div>
                <div className="eyebrow">
                  <AnimatedShieldIcon size={13} /> ORGANIZATION-LEVEL CONTROL
                </div>
                <h2>Keep contract work organized, visible, and access-controlled.</h2>
                <p>
                  Every user belongs to an organization with role-aware permissions. Data stays separated by workspace, and every action is recorded for accountability.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="feature-grid"
            style={{ marginTop: 44 }}
          >
            {securityPoints.map(({ title, text }) => (
              <motion.div
                key={title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="feature-card"
              >
                <div className="dx-app-icon violet" style={{ width: 44, height: 44, marginBottom: 18 }}>
                  <AnimatedShieldIcon size={21} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="inner-cta" style={{ marginTop: 48 }}>
            <h2>Start building on a secure foundation.</h2>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link href="/register" className="btn btn-primary">
                Create a workspace
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Talk to our team
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
