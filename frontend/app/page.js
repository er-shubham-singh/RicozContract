import Link from 'next/link';
import SiteNav from '../components/SiteNav';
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

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <AnimatedSparklesIcon size={14} /> ENTERPRISE CONTRACT LIFECYCLE MANAGEMENT
              </div>
              <h1>
                Simplify. Manage. Secure Every <span>Contract.</span>
              </h1>
              <p className="hero-lede">
                Manage your complete contract lifecycle from creation and negotiation to approval, execution, and renewal — all in one secure workspace.
              </p>
              <div className="hero-actions">
                <Link href="/register" className="btn btn-primary btn-large">
                  Get Started <AnimatedArrowRightIcon size={17} />
                </Link>
                <Link href="/contact" className="btn btn-secondary btn-large">
                  Book a Demo <AnimatedArrowUpRightIcon size={17} />
                </Link>
              </div>
              <div className="hero-proof">
                <span>
                  <AnimatedCheckCircleIcon size={16} /> Contract repository
                </span>
                <span>
                  <AnimatedCheckCircleIcon size={16} /> Approval workflows
                </span>
                <span>
                  <AnimatedCheckCircleIcon size={16} /> Renewal visibility
                </span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-glow" />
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
            <span>BUILT FOR TEAMS THAT MANAGE IMPORTANT AGREEMENTS</span>
            <div>
              <b>Legal</b>
              <b>Procurement</b>
              <b>Operations</b>
              <b>Finance</b>
              <b>Sales</b>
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

          <div className="feature-grid">
            {features.map(({ icon: Icon, color, title, text }) => (
              <article className="feature-card" key={title}>
                <div className={`dx-app-icon ${color}`} style={{ width: 44, height: 44, marginBottom: 18 }}>
                  <Icon size={21} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href="/features">
                  Explore feature <AnimatedArrowUpRightIcon size={14} />
                </Link>
              </article>
            ))}
          </div>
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

        <section className="security-section container" id="about">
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
        <div className="container footer-inner">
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
          <p>© {new Date().getFullYear()} RicozContract. All rights reserved.</p>
          <div>
            <Link href="/features">Features</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/login">Sign in</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
