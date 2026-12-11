'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SiteNav from '../../components/SiteNav';
import {
  AnimatedBranchIcon,
  AnimatedCalendarClockIcon,
  AnimatedChartIcon,
  AnimatedFileCheckIcon,
  AnimatedFilePlusIcon,
  AnimatedPenIcon,
  AnimatedRenewIcon,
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

const solutions = [
  {
    icon: AnimatedFilePlusIcon,
    color: 'purple',
    title: 'Template-driven creation',
    text: 'Start from vetted contract templates or import your own documents. Build agreements faster with pre-approved clause libraries.'
  },
  {
    icon: AnimatedPenIcon,
    color: 'green',
    title: 'Negotiation & redlining',
    text: 'Keep comments, revisions, and versions connected to the agreement. Track who changed what and when across every draft.'
  },
  {
    icon: AnimatedBranchIcon,
    color: 'amber',
    title: 'Approval workflows',
    text: 'Route contracts to the right reviewers based on role, value, and department. Capture decisions with timestamps and full audit trails.'
  },
  {
    icon: AnimatedFileCheckIcon,
    color: 'violet',
    title: 'Execution tracking',
    text: 'See exactly where each agreement stands—draft, review, approval, signing, or executed. Attach signed copies directly to the record.'
  },
  {
    icon: AnimatedCalendarClockIcon,
    color: 'sky',
    title: 'Obligations & renewals',
    text: 'Track key dates, milestones, and renewal windows before they become urgent. Never miss a deadline or auto-renewal again.'
  },
  {
    icon: AnimatedChartIcon,
    color: 'rose',
    title: 'Portfolio reporting',
    text: 'Understand your contract portfolio with searchable records, status dashboards, and insights across legal, procurement, and finance.'
  },
  {
    icon: AnimatedRenewIcon,
    color: 'amber',
    title: 'Renewal management',
    text: 'Proactively manage expiring contracts with renewal reminders and counterparty outreach built into the workspace.'
  },
  {
    icon: AnimatedShieldIcon,
    color: 'violet',
    title: 'Role-based access control',
    text: 'Organization-scoped workspaces with role-aware permissions. Keep contract data separated and visible only to the right people.'
  }
];

export default function SolutionsPage() {
  return (
    <>
      <SiteNav />
      <main className="inner-page">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">
              <AnimatedSparklesIcon size={13} /> PURPOSE-BUILT FOR EVERY STAGE
            </div>
            <h1>
              Contract solutions for <span>every business team.</span>
            </h1>
            <p>
              RicozContract gives legal, procurement, sales, and finance a shared workspace to create, negotiate, approve, execute, and renew agreements—without chasing emails or lost versions.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="feature-grid"
          >
            {solutions.map(({ icon: Icon, color, title, text }) => (
              <motion.div
                key={title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="feature-card"
              >
                <div className={`dx-app-icon ${color}`} style={{ width: 44, height: 44, marginBottom: 18 }}>
                  <Icon size={21} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="inner-cta" style={{ marginTop: 48 }}>
            <h2>Find the solution that fits your team.</h2>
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
