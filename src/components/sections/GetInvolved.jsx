import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';

const tabs = [
  {
    id: 'invest',
    label: 'Invest in Fyn',
    emoji: '📈',
    pitch: 'Invest in India\'s EV revolution.',
    points: ['Asset-light model', 'Path to profitability', 'IPO-oriented growth vision', 'Scaling pan-India'],
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Rahul Mehta' },
      { name: 'organisation', label: 'Organisation', type: 'text', placeholder: 'Acme Capital' },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'rahul@example.com' },
      {
        name: 'range', label: 'Investment Range', type: 'select',
        options: ['< ₹50 Lakhs', '₹50L – ₹1 Cr', '₹1 Cr – ₹5 Cr', '₹5 Cr+'],
      },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Tell us about your investment thesis...' },
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise Clients',
    emoji: '🏢',
    pitch: 'Deploy EVs for your enterprise.',
    points: ['3W and 4W EV fleets', 'Flexible contracts', 'Real-time tracking', 'Proven enterprise deployment', 'Pan-city onboarding'],
    fields: [
      { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Priya Sharma' },
      { name: 'company', label: 'Company', type: 'text', placeholder: 'Delhivery Ltd.' },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'priya@company.com' },
      { name: 'fleet_size', label: 'Fleet Size Needed', type: 'text', placeholder: 'e.g. 50 vehicles' },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Tell us about your logistics needs...' },
    ],
  },
  {
    id: 'refynd',
    label: 'Refynd Partner',
    emoji: '🚗',
    pitch: 'List your EVs on Refynd.',
    points: ['Lease / rent / sale marketplace', 'Verified EV buyers', 'OEM & financier partnerships', 'Verification & transaction support', 'Revenue-share models'],
    fields: [
      { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Amit Jain' },
      { name: 'company', label: 'Company / Brand', type: 'text', placeholder: 'GreenWheels Pvt Ltd.' },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'amit@company.com' },
      { name: 'ev_count', label: 'Number of EVs', type: 'text', placeholder: 'e.g. 25 vehicles' },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Describe your EV inventory...' },
    ],
  },
  {
    id: 'infynity',
    label: 'INFYNITY Partner',
    emoji: '🤝',
    pitch: 'Reach 1M+ EV drivers through INFYNITY.',
    points: ['Financial products', 'Insurance & health benefits', 'Skill training', 'Captive verified EV workforce'],
    fields: [
      { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Sunita Rao' },
      { name: 'organisation', label: 'Organisation', type: 'text', placeholder: 'FinTech Solutions' },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'sunita@fintech.com' },
      { name: 'product_type', label: 'Product / Service Type', type: 'text', placeholder: 'e.g. Micro-insurance, Savings' },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Tell us how you can serve our driver community...' },
    ],
  },
  {
    id: 'drive',
    label: 'Drive with Fyn',
    emoji: '⚡',
    pitch: 'Drive with Fyn. Earn more.',
    points: ['Guaranteed daily earnings', 'EV training & certification', 'Insurance & health benefits', 'Flexible working hours', 'No vehicle ownership cost'],
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Raju Kumar' },
      { name: 'phone', label: 'Mobile Number', type: 'tel', placeholder: '+91 98765 43210' },
      { name: 'city', label: 'City', type: 'text', placeholder: 'Bangalore' },
      { name: 'vehicle_type', label: 'Preferred Vehicle', type: 'select', options: ['3-Wheeler Cargo', '4-Wheeler Cargo', 'EV Auto (Passenger)'] },
      { name: 'message', label: 'Message (Optional)', type: 'textarea', placeholder: 'Any questions or additional info...' },
    ],
  },
];

const Field = ({ field }) => {
  const base = 'w-full bg-[#1E1E1E] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-sm text-[#F4F4EF] placeholder-[#7A7A75] focus:outline-none focus:border-[#E8197A] focus:ring-1 focus:ring-[rgba(232,25,122,0.3)] transition-all duration-200';

  if (field.type === 'textarea') {
    return <textarea name={field.name} placeholder={field.placeholder} rows={3} className={`${base} resize-none`} required />;
  }
  if (field.type === 'select') {
    return (
      <select name={field.name} className={`${base} appearance-none cursor-pointer`} required>
        <option value="">Select...</option>
        {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  }
  return <input name={field.name} type={field.type} placeholder={field.placeholder} className={base} required />;
};

const GetInvolved = () => {
  const [activeTab, setActiveTab] = useState('invest');
  const [submitted, setSubmitted] = useState({});
  const tab = tabs.find((t) => t.id === activeTab);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted((prev) => ({ ...prev, [activeTab]: true }));
  };

  return (
    <section id="get-involved" className="py-24 lg:py-32 bg-[#0F0F0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[500px] h-48 bg-[rgba(232,25,122,0.06)] blur-[80px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get Involved"
          title="Your move. Join Fyn."
          subtitle="Whether you're an investor, enterprise, partner, or driver — there's a place for you in the Fyn ecosystem."
        />

        {/* Tab nav — horizontal scroll on mobile */}
        <div className="flex gap-2 mt-10 mb-8 overflow-x-auto pb-2 justify-center flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border whitespace-nowrap transition-all duration-250 ${
                activeTab === t.id
                  ? 'bg-[#E8197A] border-[#E8197A] text-white shadow-[0_0_20px_rgba(232,25,122,0.3)]'
                  : 'bg-transparent border-[rgba(255,255,255,0.08)] text-[#7A7A75] hover:text-[#F4F4EF] hover:border-[rgba(255,255,255,0.15)]'
              }`}
            >
              <span>{t.emoji}</span> {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Pitch side */}
              <div className="bg-[#161616] border border-[rgba(232,25,122,0.2)] rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[rgba(232,25,122,0.05)] blur-[60px] rounded-full" />
                <div className="text-4xl mb-5">{tab.emoji}</div>
                <h3 className="text-2xl font-black text-[#F4F4EF] mb-4">{tab.pitch}</h3>
                <ul className="space-y-3">
                  {tab.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-[#7A7A75] text-sm">
                      <CheckCircle2 size={15} className="text-[#E8197A] shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-[rgba(255,255,255,0.06)]">
                  <p className="text-[#7A7A75] text-xs">Questions? Reach us at</p>
                  <a href="mailto:hello@fynmobility.com" className="text-[#E8197A] text-sm font-semibold hover:underline">
                    hello@fynmobility.com
                  </a>
                </div>
              </div>

              {/* Form side */}
              <div className="bg-[#161616] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8">
                {submitted[activeTab] ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center gap-4 py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-[rgba(34,197,94,0.1)] border border-[rgba(34,197,94,0.3)] flex items-center justify-center">
                      <CheckCircle2 size={28} className="text-[#22C55E]" />
                    </div>
                    <h4 className="text-xl font-bold text-[#F4F4EF]">Thanks! We'll be in touch.</h4>
                    <p className="text-[#7A7A75] text-sm">Our team will reach out within 48 hours.</p>
                    <button
                      onClick={() => setSubmitted((p) => ({ ...p, [activeTab]: false }))}
                      className="text-xs text-[#7A7A75] hover:text-[#E8197A] transition-colors mt-2"
                    >
                      Submit another response
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h4 className="text-lg font-bold text-[#F4F4EF] mb-5">Tell us about yourself</h4>
                    {tab.fields.map((field) => (
                      <div key={field.name}>
                        <label className="block text-xs font-semibold text-[#7A7A75] mb-1.5 tracking-wide">
                          {field.label}
                        </label>
                        <Field field={field} />
                      </div>
                    ))}
                    <Button type="submit" variant="primary" size="md" className="w-full mt-2">
                      <Send size={15} /> Submit
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default GetInvolved;
