import Link from 'next/link';
import SiteNav from '../../components/SiteNav';
import {
  AnimatedArrowRightIcon,
  AnimatedBriefcaseIcon,
  AnimatedCheckCircleIcon,
  AnimatedShieldIcon,
  AnimatedSparklesIcon
} from '../../components/AnimatedIcons';

const plans = [
  {
    name: 'Starter',
    desc: 'For small teams getting organized.',
    price: 'Let’s talk',
    icon: AnimatedBriefcaseIcon,
    color: 'green',
    features: ['Central contract repository', 'Core contract records', 'Basic approval queue', 'Email support']
  },
  {
    name: 'Professional',
    desc: 'For growing teams managing more agreements.',
    price: 'Request pricing',
    featured: true,
    icon: AnimatedSparklesIcon,
    color: 'purple',
    features: [
      'Everything in Starter',
      'Configurable approval steps',
      'Renewal and expiry tracking',
      'Team roles and permissions',
      'Portfolio reporting'
    ]
  },
  {
    name: 'Enterprise',
    desc: 'For complex organizations and processes.',
    price: 'Custom',
    icon: AnimatedShieldIcon,
    color: 'sky',
    features: [
      'Everything in Professional',
      'Advanced workflow design',
      'Integration planning',
      'Dedicated onboarding',
      'Custom security review'
    ]
  }
];

export default function PricingPage() {
  return (
    <>
      <SiteNav />
      <main className="inner-page">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">
              <AnimatedSparklesIcon size={13} /> FLEXIBLE PLANS
            </div>
            <h1>
              Simple plans for <span>serious contract work.</span>
            </h1>
            <p>Tell us about your team, contract volume, and process. We’ll recommend a suitable plan.</p>
          </div>
          <div className="pricing-grid">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <article className={`pricing-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
                  {plan.featured && <div className="popular-label">POPULAR CHOICE</div>}
                  <div className={`dx-app-icon ${plan.color}`} style={{ width: 42, height: 42, marginBottom: 14 }}>
                    <Icon size={20} />
                  </div>
                  <h3>{plan.name}</h3>
                  <p>{plan.desc}</p>
                  <div className="plan-price">{plan.price}</div>
                  <Link href="/contact" className={`btn ${plan.featured ? 'btn-primary' : 'btn-secondary'}`}>
                    Contact us <AnimatedArrowRightIcon size={16} />
                  </Link>
                  <div className="plan-divider" />
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <AnimatedCheckCircleIcon size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <p className="pricing-note">
            Pricing is discussed based on organization size, user count, contract volume, integrations, and support requirements.
          </p>
        </div>
      </main>
    </>
  );
}
