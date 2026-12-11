'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SiteNav from '../components/SiteNav';
import Hero3D from '../components/Hero3D';
import {
  AnimatedArrowRightIcon,
  AnimatedArrowUpRightIcon,
  AnimatedBranchIcon,
  AnimatedBriefcaseIcon,
  AnimatedCalendarClockIcon,
  AnimatedChartIcon,
  AnimatedCheckCircleIcon,
  AnimatedClipboardIcon,
  AnimatedClockIcon,
  AnimatedDashboardIcon,
  AnimatedFileCheckIcon,
  AnimatedFileIcon,
  AnimatedFilePlusIcon,
  AnimatedLockIcon,
  AnimatedPenIcon,
  AnimatedRenewIcon,
  AnimatedShieldIcon,
  AnimatedSparklesIcon,
  BrandEmblem
} from '../components/AnimatedIcons';

const features = [
  { icon: AnimatedFilePlusIcon, color: 'purple', title: 'Contract creation', text: 'Start from a reusable template or create a contract around your business requirements.' },
  { icon: AnimatedPenIcon, color: 'green', title: 'Negotiation & redlining', text: 'Keep comments, revisions, and contract versions organized in one place.' },
  { icon: AnimatedBranchIcon, color: 'amber', title: 'Approval workflows', text: 'Route agreements to the right reviewers and keep decisions traceable.' },
  { icon: AnimatedFileCheckIcon, color: 'violet', title: 'Execution tracking', text: 'See where agreements stand and keep signed copies attached to the record.' },
  { icon: AnimatedCalendarClockIcon, color: 'sky', title: 'Obligations & renewals', text: 'Track important dates, owners, milestones, and renewal windows.' },
  { icon: AnimatedChartIcon, color: 'rose', title: 'Reporting & insights', text: 'Understand your contract portfolio with searchable records and reporting.' }
];

const lifecycle = [
  { step: '01', title: 'Create', text: 'Start with templates or an existing file.', icon: AnimatedFilePlusIcon, color: 'purple' },
  { step: '02', title: 'Review', text: 'Collect input and manage revisions.', icon: AnimatedPenIcon, color: 'green' },
  { step: '03', title: 'Approve & sign', text: 'Coordinate decisions and signing.', icon: AnimatedClipboardIcon, color: 'amber' },
  { step: '04', title: 'Track & renew', text: 'Manage dates, duties, and renewals.', icon: AnimatedRenewIcon, color: 'sky' }
];

const capabilities = [
  ['Legal', 'Contract governance'],
  ['Procurement', 'Supplier agreements'],
  ['Operations', 'Workflow & delivery'],
  ['Finance', 'Commercial oversight'],
  ['Sales', 'Revenue contracts'],
  ['IT & Security', 'Risk management'],
  ['People & HR', 'Employment agreements']
];

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-copy"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="eyebrow"
              >
                <AnimatedSparklesIcon size={14} /> ENTERPRISE CONTRACT LIFECYCLE MANAGEMENT
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className=""
                style={{ fontSize: 'clamp(40px, 4.9vw, 62px)', lineHeight: 1.05, letterSpacing: '-0.04em', margin: '20px 0 18px', maxWidth: '600px' }}
              >
                Simplify. Manage. Secure Every <span>Contract.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="hero-lede"
              >
                Manage your complete contract lifecycle from creation and negotiation to approval, execution, and renewal — all in one secure workspace.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="hero-actions"
              >
                <Link href="/register" className="btn btn-primary btn-large">
                  Get Started <AnimatedArrowRightIcon size={17} />
                </Link>
                <Link href="/contact" className="btn btn-secondary btn-large">
                  Book a Demo <AnimatedArrowUpRightIcon size={17} />
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="hero-proof"
              >
                <span>
                  <AnimatedCheckCircleIcon size={16} /> Contract repository
                </span>
                <span>
                  <AnimatedCheckCircleIcon size={16} /> Approval workflows
                </span>
                <span>
                  <AnimatedCheckCircleIcon size={16} /> Renewal visibility
                </span>
              </motion.div>
            </motion.div>

            <div className="hero-visual">
              <div className="visual-glow" />
              <Hero3D />
              <div className="dashboard-preview">
                <div className="preview-sidebar" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                  <div className="preview-logo">
                    <span className="brand-mark">
                      <BrandEmblem size={15} />
                    </span>
                    <b>Ricoz</b>
                  </div>
                  <div className="preview-active">
                    <AnimatedDashboardIcon size={13} /> Overview
                  </div>
                  <div>
                    <AnimatedFileIcon size={13} /> Contracts
                  </div>
                  <div>
                    <AnimatedClipboardIcon size={13} /> Approvals
                  </div>
                  <div>
                    <AnimatedRenewIcon size={13} /> Renewals
                  </div>
                  <div>
                    <AnimatedChartIcon size={13} /> Reports
                  </div>
                </div>

                <div className="preview-main">
                  <div className="preview-header">
                    <span>Dashboard</span>
                    <span className="preview-pill">
                      <AnimatedShieldIcon size={12} /> Workspace
                    </span>
                  </div>
                  <div className="preview-stats">
                    <div style={{ background: 'linear-gradient(135deg, #7c4dff, #6342f5)', color: '#fff', border: 0 }}>
                      <small style={{ color: 'rgba(255,255,255,0.88)' }}>
                        Total <AnimatedFileIcon size={11} />
                      </small>
                      <b className="tabular-nums">248</b>
                      <em style={{ color: 'rgba(255,255,255,0.9)' }}>↑ 12.4%</em>
                    </div>
                    <div style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', border: 0 }}>
                      <small style={{ color: 'rgba(255,255,255,0.88)' }}>
                        Active <AnimatedBriefcaseIcon size={11} />
                      </small>
                      <b className="tabular-nums">164</b>
                      <em style={{ color: 'rgba(255,255,255,0.9)' }}>↑ 8.2%</em>
                    </div>
                    <div style={{ background: 'linear-gradient(135deg, #ff6337, #f43f5e)', color: '#fff', border: 0 }}>
                      <small style={{ color: 'rgba(255,255,255,0.88)' }}>
                        Pending <AnimatedClockIcon size={11} />
                      </small>
                      <b className="tabular-nums">18</b>
                      <em style={{ color: 'rgba(255,255,255,0.9)' }}>Review queue</em>
                    </div>
                  </div>
                  <div className="preview-panels">
                    <div className="preview-panel">
                      <b>Contract pipeline</b>
                      <div className="pipeline-row">
                        <span>Draft</span>
                        <i style={{ width: '42%', background: '#059669' }} />
                      </div>
                      <div className="pipeline-row">
                        <span>In review</span>
                        <i style={{ width: '65%', background: '#059669' }} />
                      </div>
                      <div className="pipeline-row">
                        <span>Approved</span>
                        <i style={{ width: '78%', background: '#059669' }} />
                      </div>
                      <div className="pipeline-row">
                        <span>Executed</span>
                        <i style={{ width: '88%', background: '#059669' }} />
                      </div>
                    </div>
                    <div className="preview-panel preview-chart">
                      <b>Portfolio status</b>
                      <div className="donut">
                        <span>
                          248<small>Contracts</small>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="preview-table">
                    <b>Recent agreements</b>
                    <div>
                      <span>IT Services Agreement</span>
                      <i>active</i>
                    </div>
                    <div>
                      <span>Marketing Services Contract</span>
                      <i className="pending">pending</i>
                    </div>
                    <div>
                      <span>Software License Agreement</span>
                      <i className="review">in review</i>
                    </div>
                  </div>
                </div>
              </div>

              <div className="floating-note">
                <span className="floating-note-icon">
                  <AnimatedShieldIcon size={18} />
                </span>
                <span>
                  <b>One secure workspace</b>
                  <small>Contracts, people, and live approvals</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-inner">
            <span className="trust-label">CAPABILITIES IN MOTION</span>
            <div className="trust-marquee">
              <div className="trust-track">
                {capabilities.map(([team, capability]) => (
                  <span className="trust-chip" key={team}>
                    <span className="trust-chip-icon" aria-hidden="true"><AnimatedSparklesIcon size={15} /></span>
                    <span className="trust-chip-copy">
                      <strong>{team}</strong>
                      <small>{capability}</small>
                    </span>
                  </span>
                ))}
                {capabilities.map(([team, capability]) => (
                  <span className="trust-chip" key={`duplicate-${team}`} aria-hidden="true">
                    <span className="trust-chip-icon"><AnimatedSparklesIcon size={15} /></span>
                    <span className="trust-chip-copy">
                      <strong>{team}</strong>
                      <small>{capability}</small>
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section container" id="features">
          <div className="section-heading">
            <div className="eyebrow">
              <AnimatedSparklesIcon size={13} /> ONE CONNECTED WORKSPACE
            </div>
            <h2>
              Every contract step, <span>under control.</span>
            </h2>
            <p>Bring people, processes, and agreement records together with a clear view of what needs attention.</p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="feature-grid"
          >
            {features.map(({ icon: Icon, color, title, text }) => (
              <motion.div
                key={title}
                whileHover={{ y: -6 }}
                className="feature-card"
              >
                <div className={`dx-app-icon ${color}`} style={{ width: 44, height: 44, marginBottom: 18 }}>
                  <Icon size={21} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href="/features">
                  Explore feature <AnimatedArrowUpRightIcon size={14} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="lifecycle-section" id="solutions">
          <div className="container lifecycle-grid">
            <div>
              <div className="eyebrow">
                <AnimatedRenewIcon size={13} /> FROM FIRST DRAFT TO RENEWAL
              </div>
              <h2>
                A clearer path through the <span>contract lifecycle.</span>
              </h2>
              <p>Give teams a repeatable process for every agreement, with ownership and next steps visible along the way.</p>
              <Link href="/features" className="btn btn-secondary">
                Explore the platform <AnimatedArrowRightIcon size={16} />
              </Link>
            </div>
            <div className="lifecycle-steps">
              {lifecycle.map(({ step, title, text, icon: StepIcon, color }) => (
                <div key={step}>
                  <b>{step}</b>
                  <span>
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </span>
                  <span className={`dx-app-icon ${color}`} style={{ marginLeft: 'auto', marginBottom: 0 }}>
                    <StepIcon size={18} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="security-section" id="about">
          <div className="security-card">
            <div className="security-orb">
              <AnimatedLockIcon size={34} />
            </div>
            <div>
              <div className="eyebrow">
                <AnimatedShieldIcon size={13} /> DESIGNED WITH CONTROL IN MIND
              </div>
              <h2>Keep contract work organized, visible, and access-controlled.</h2>
              <p>
                Role-aware access, organization-level data separation, and activity history provide a strong foundation for responsible contract operations.
              </p>
            </div>
            <div className="security-points">
              <span>
                <AnimatedCheckCircleIcon size={16} /> Role-based permissions
              </span>
              <span>
                <AnimatedCheckCircleIcon size={16} /> Organization workspaces
              </span>
              <span>
                <AnimatedCheckCircleIcon size={16} /> Activity history
              </span>
            </div>
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="container cta-inner">
            <div>
              <div className="eyebrow">
                <AnimatedSparklesIcon size={13} /> MAKE YOUR CONTRACT PROCESS CLEARER
              </div>
              <h2>Bring your agreements into one workspace.</h2>
              <p>Start with your organization and build a process that works for your team.</p>
            </div>
            <Link href="/register" className="btn btn-white btn-large">
              Create your workspace <AnimatedArrowRightIcon size={17} />
            </Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-inner">
            <div className="footer-brand">
            <Link href="/" className="brand">
              <span className="brand-mark">
                <BrandEmblem size={20} />
              </span>
              <span className="brand-text">
                <span className="brand-title">
                  Ricoz<span className="brand-light">Contract</span>
                </span>
                <small>BY RICOZ CLM</small>
              </span>
            </Link>
            <p className="footer-desc">
              One secure workspace to create, negotiate, approve, execute, and renew your contracts.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="LinkedIn" className="footer-social-link" title="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14C6.678 0 5 1.678 5 4v16c0 2.322 1.678 4 4 4h14c2.322 0 4-1.678 4-4V4c0-2.322-1.678-4-4-4zm-9 8.596c.35 0 .633.284.633.635 0 .351-.283.634-.633.634a.635.635 0 0 1-.634-.634c0-.351.283-.635.634-.635zm0-5.06c-.549 0-.994.446-.994.996 0 .55.445.996.994.996.549 0 .995-.446.995-.996 0-.55-.446-.996-.995-.996zm12.938 9.616V14.582c0-1.328-.05-2.682-.15-4.027-.137-2.035-.44-3.86-.916-5.198a157 157 0 0 0-.577-1.07c-.23-.41-.49-.801-.779-1.165-.333-.42-.692-.79-1.099-1.099-.364-.29-.755-.55-1.165-.779a156 156 0 0 0-1.07-.577c-1.342-.12-3.18-.422-5.198-.918-1.345-.102-2.699-.151-4.027-.151H9.512v11.189h2.22v-4.9c0-.723.024-1.437.1-2.138.074-.681.206-1.348.39-1.993.177-.621.396-1.212.66-1.757.264-.543.57-1.055.921-1.527s.727-.897 1.099-1.314c.372-.418.776-.796 1.204-1.131.428-.335.88-.61 1.351-.826.47-.216.967-.372 1.485-.466.519-.092 1.056-.137 1.613-.146h.039c.585-.001 1.149.033 1.723.16s1.158.264 1.709.52c.552.256 1.058.579 1.507.966q.676.584 1.017 1.338c.201.448.314.945.315 1.491v7.508h2.318z" /></svg>
              </a>
              <a href="#" aria-label="Twitter" className="footer-social-link" title="X / Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z" /></svg>
              </a>
              <a href="#" aria-label="GitHub" className="footer-social-link" title="GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.645 1.653.24 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12.257c0-6.626-5.373-12-12-12" /></svg>
              </a>
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-link-group">
              <strong>Product</strong>
              <Link href="/features">Features</Link>
              <Link href="/solutions">Solutions</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/security">Security</Link>
              <Link href="/contact">Contact Sales</Link>
            </div>
            <div className="footer-link-group">
              <strong>Company</strong>
              <Link href="/register">Get Started</Link>
              <Link href="/login">Log in</Link>
              <a href="#">About</a>
              <a href="#">Careers</a>
              <a href="#">Press</a>
              <a href="#">Blog</a>
            </div>
            <div className="footer-link-group">
              <strong>Legal</strong>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
              <a href="#">Security</a>
              <a href="#">Sitemap</a>
            </div>
          </div>
          <div className="footer-newsletter">
            <strong>Stay updated</strong>
            <p className="footer-desc small">Subscribe for product updates, contract management tips, and industry insights.</p>
            <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Work email" required />
              <button type="submit" className="btn btn-primary btn-small subscribe-btn">Subscribe</button>
            </form>
          </div>
        </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <p className="footer-copy">© {new Date().getFullYear()} RicozContract. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
