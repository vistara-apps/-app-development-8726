export const businessModelTemplates = [
  {
    id: 'saas-b2b',
    name: 'B2B SaaS Platform',
    category: 'SaaS',
    description: 'Subscription-based software for businesses with recurring revenue model',
    targetAudience: 'Small to medium businesses',
    valueProposition: 'Streamline business operations with automated workflows',
    revenueStreams: ['Monthly subscriptions', 'Annual subscriptions', 'Premium features'],
    costStructure: ['Development costs', 'Cloud hosting', 'Customer support', 'Marketing'],
    pricingTiers: [
      { name: 'Starter', price: 29, features: ['Basic features', 'Email support'] },
      { name: 'Professional', price: 79, features: ['Advanced features', 'Priority support', 'Integrations'] },
      { name: 'Enterprise', price: 199, features: ['All features', 'Dedicated support', 'Custom integrations'] }
    ],
    retentionStrategies: ['Onboarding program', 'Regular feature updates', 'Customer success team']
  },
  {
    id: 'ecommerce-d2c',
    name: 'Direct-to-Consumer E-commerce',
    category: 'E-commerce',
    description: 'Online store selling products directly to consumers',
    targetAudience: 'Online shoppers aged 25-45',
    valueProposition: 'High-quality products at competitive prices with fast shipping',
    revenueStreams: ['Product sales', 'Subscription boxes', 'Affiliate commissions'],
    costStructure: ['Product costs', 'Shipping', 'Marketing', 'Platform fees'],
    pricingTiers: [
      { name: 'Single Purchase', price: 'Variable', features: ['One-time purchase', 'Standard shipping'] },
      { name: 'Subscription', price: 'Monthly', features: ['Regular deliveries', 'Free shipping', 'Discounts'] }
    ],
    retentionStrategies: ['Loyalty program', 'Email marketing', 'Personalized recommendations']
  },
  {
    id: 'creator-economy',
    name: 'Creator Economy Platform',
    category: 'Creator Economy',
    description: 'Platform for content creators to monetize their audience',
    targetAudience: 'Content creators and their audiences',
    valueProposition: 'Multiple monetization streams for creators with engaged community',
    revenueStreams: ['Platform fees', 'Premium subscriptions', 'Transaction fees'],
    costStructure: ['Platform development', 'Content hosting', 'Payment processing', 'Creator payouts'],
    pricingTiers: [
      { name: 'Free', price: 0, features: ['Basic tools', 'Limited analytics'] },
      { name: 'Creator Pro', price: 19, features: ['Advanced analytics', 'Custom branding', 'Priority support'] }
    ],
    retentionStrategies: ['Creator education', 'Community building', 'Revenue optimization tools']
  },
  {
    id: 'marketplace',
    name: 'Two-Sided Marketplace',
    category: 'Marketplace',
    description: 'Platform connecting buyers and sellers with transaction facilitation',
    targetAudience: 'Service providers and service seekers',
    valueProposition: 'Trusted platform for finding and booking services',
    revenueStreams: ['Transaction fees', 'Listing fees', 'Premium memberships'],
    costStructure: ['Platform development', 'Payment processing', 'Customer support', 'Marketing'],
    pricingTiers: [
      { name: 'Basic Listing', price: 0, features: ['Free listings', 'Basic profile'] },
      { name: 'Premium', price: 29, features: ['Featured listings', 'Advanced analytics', 'Priority support'] }
    ],
    retentionStrategies: ['Rating system', 'Dispute resolution', 'Seller tools and education']
  },
  {
    id: 'consulting',
    name: 'Consulting Services',
    category: 'Services',
    description: 'Professional consulting services with expertise-based pricing',
    targetAudience: 'Businesses needing specialized expertise',
    valueProposition: 'Expert knowledge and customized solutions for business challenges',
    revenueStreams: ['Hourly consulting', 'Project-based fees', 'Retainer agreements'],
    costStructure: ['Consultant time', 'Travel expenses', 'Tools and software', 'Marketing'],
    pricingTiers: [
      { name: 'Hourly', price: 150, features: ['Per-hour billing', 'Email support'] },
      { name: 'Project', price: 'Variable', features: ['Fixed project price', 'Dedicated support'] },
      { name: 'Retainer', price: 5000, features: ['Monthly retainer', 'Priority access', 'Strategic planning'] }
    ],
    retentionStrategies: ['Regular check-ins', 'Value reporting', 'Relationship building']
  }
];

export const getTemplateById = (id) => {
  return businessModelTemplates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category) => {
  return businessModelTemplates.filter(template => template.category === category);
};