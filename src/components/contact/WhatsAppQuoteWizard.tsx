import React, { useEffect, useState } from 'react';
import { X, Check, Calculator, ArrowRight, MessageSquare, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { getWhatsAppUrl } from '../../lib/whatsapp';
import { formatINR, getOriginalPrice, SITE_DISCOUNT_PERCENT } from '../../lib/currency';

interface WhatsAppQuoteWizardProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
}

export const WhatsAppQuoteWizard: React.FC<WhatsAppQuoteWizardProps> = ({
  isOpen,
  onClose,
  initialCategory = 'Business Website'
}) => {
  const [step, setStep] = useState(1);
  const [websiteType, setWebsiteType] = useState('Business Website');
  const [pagesCount, setPagesCount] = useState('1-5 Pages');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Responsive Mobile Design',
    'WhatsApp Contact Button',
    'SEO Basic Setup'
  ]);
  const [timeline, setTimeline] = useState('Standard (7-10 days)');
  const [businessName, setBusinessName] = useState('');
  const [templateNote, setTemplateNote] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    const known = [
      'Business Website',
      'E-Commerce Store',
      'Portfolio Website',
      'Restaurant & Dining',
      'Healthcare & Clinic',
      'Education & Institute',
      'Startup SaaS Landing Page',
      'Custom Website Design',
    ];
    if (known.includes(initialCategory)) {
      setWebsiteType(initialCategory === 'Custom Website Design' ? 'Business Website' : initialCategory);
      setTemplateNote('');
    } else {
      // Template customize flow: "Business - Template Name"
      if (initialCategory.startsWith('E-Commerce')) setWebsiteType('E-Commerce Store');
      else if (initialCategory.startsWith('Portfolio')) setWebsiteType('Portfolio Website');
      else if (initialCategory.startsWith('Restaurant')) setWebsiteType('Restaurant & Dining');
      else if (initialCategory.startsWith('Healthcare')) setWebsiteType('Healthcare & Clinic');
      else if (initialCategory.startsWith('Education')) setWebsiteType('Education & Institute');
      else if (initialCategory.startsWith('Landing')) setWebsiteType('Startup SaaS Landing Page');
      else setWebsiteType('Business Website');
      setTemplateNote(initialCategory);
    }
  }, [isOpen, initialCategory]);

  if (!isOpen) return null;

  const websiteTypes = [
    { name: 'Business Website', basePrice: 47900, desc: 'Corporate, Law, Real Estate, Consulting' },
    { name: 'E-Commerce Store', basePrice: 69900, desc: 'Fashion, Tech, Furniture, Shopping Cart' },
    { name: 'Portfolio Website', basePrice: 34900, desc: 'Photographers, Designers, Freelancers' },
    { name: 'Restaurant & Dining', basePrice: 39900, desc: 'Digital Menu, Reservation, Takeaway' },
    { name: 'Healthcare & Clinic', basePrice: 52900, desc: 'Doctor Directory, Patient Booking' },
    { name: 'Education & Institute', basePrice: 58900, desc: 'Admissions, Courses, LMS Portal' },
    { name: 'Startup SaaS Landing Page', basePrice: 34900, desc: 'High-converting single page app' }
  ];

  const featureOptions = [
    { name: 'Responsive Mobile Design', price: 0, required: true },
    { name: 'WhatsApp Contact Button', price: 0, required: true },
    { name: 'SEO Basic Setup', price: 0, required: true },
    { name: 'Advanced Technical SEO & Schema', price: 11900 },
    { name: 'E-Commerce Shopping Cart & Checkout', price: 23900 },
    { name: 'Custom Admin CMS Dashboard', price: 17900 },
    { name: 'Multi-Language Support', price: 14900 },
    { name: 'Custom Animations & Micro-Interactions', price: 10900 },
    { name: 'High-Speed Cloud Hosting & SSL (1 Year)', price: 9900 }
  ];

  const toggleFeature = (name: string, required?: boolean) => {
    if (required) return;
    setSelectedFeatures(prev =>
      prev.includes(name) ? prev.filter(f => f !== name) : [...prev, name]
    );
  };

  const calculateEstimate = () => {
    const selectedTypeObj = websiteTypes.find(t => t.name === websiteType) || websiteTypes[0];
    let total = selectedTypeObj.basePrice;

    if (pagesCount === '6-12 Pages') total += 17900;
    if (pagesCount === '15+ Custom Pages') total += 34900;

    featureOptions.forEach(f => {
      if (selectedFeatures.includes(f.name) && !f.required) {
        total += f.price;
      }
    });

    if (timeline === 'Express Rush (3-5 days)') total += 14900;

    return total;
  };

  const estimatedTotal = calculateEstimate();

  const handleFinish = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    const msg = `Hello! I'm interested in getting a website designed for my business. Please share more details.

📌 *Project Details:*
- *Business:* ${businessName || 'Not specified'}
- *Website Type:* ${websiteType}${templateNote ? `\n- *Template Interest:* ${templateNote}` : ''}
- *Page Count:* ${pagesCount}
- *Features Needed:* ${selectedFeatures.join(', ')}
- *Timeline:* ${timeline}
- *Estimated Price (after ${SITE_DISCOUNT_PERCENT}% OFF):* ~${formatINR(estimatedTotal)}
- *MRP before discount:* ~${formatINR(getOriginalPrice(estimatedTotal))}

Please review and share the *final quotation* from your sales team. I may have custom requirements.`;

    window.open(getWhatsAppUrl(msg), '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-brand-700 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/10 rounded-2xl backdrop-blur-md">
              <Calculator className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-sans">Instant Website Cost Estimator</h3>
              <p className="text-xs text-brand-100">Step {step} of 3 • Customized Instant Quote</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5">
          <div
            className="bg-amber-400 h-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Step 1: Select Type & Pages */}
          {step === 1 && (
            <div className="space-y-5 animate-in slide-in-from-right duration-200">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  1. Business Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Acme Tech Solutions"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  2. Select Website Category
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {websiteTypes.map((type) => (
                    <button
                      key={type.name}
                      onClick={() => setWebsiteType(type.name)}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        websiteType === type.name
                          ? 'border-brand-500 bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-300 font-bold shadow-sm'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold">{type.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 font-mono text-slate-600 dark:text-slate-300">
                          From {formatINR(type.basePrice)}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{type.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  3. Estimated Page Count
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['1-5 Pages', '6-12 Pages', '15+ Custom Pages'].map((pc) => (
                    <button
                      key={pc}
                      onClick={() => setPagesCount(pc)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold text-center transition-all ${
                        pagesCount === pc
                          ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {pc}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Features Checklist */}
          {step === 2 && (
            <div className="space-y-4 animate-in slide-in-from-right duration-200">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Select Desired Features & Add-ons
                </h4>
                <span className="text-xs text-brand-500 font-semibold">
                  {selectedFeatures.length} Selected
                </span>
              </div>

              <div className="space-y-2.5">
                {featureOptions.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.name);
                  return (
                    <div
                      key={feat.name}
                      onClick={() => toggleFeature(feat.name, feat.required)}
                      className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                        isChecked
                          ? 'border-brand-500 bg-brand-500/5 dark:bg-brand-500/15'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                          isChecked
                            ? 'bg-brand-600 border-brand-600 text-white'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                          {feat.name} {feat.required && <span className="text-xs text-emerald-500 font-bold ml-1">(Included)</span>}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono">
                        {feat.price === 0 ? 'FREE' : `+${formatINR(feat.price)}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Summary & Final Calculation */}
          {step === 3 && (
            <div className="space-y-6 animate-in slide-in-from-right duration-200">
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Select Project Timeline
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Standard (7-10 days)', 'Express Rush (3-5 days)'].map((tl) => (
                    <button
                      key={tl}
                      onClick={() => setTimeline(tl)}
                      className={`p-3 rounded-xl border text-xs font-bold text-center transition-all ${
                        timeline === tl
                          ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {tl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Estimate Result Box */}
              <div className="bg-slate-900 text-white p-6 rounded-3xl border border-brand-500/40 relative overflow-hidden shadow-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs uppercase font-bold text-brand-400 tracking-wider">
                      Estimated Investment
                    </span>
                    <div className="text-sm line-through text-slate-500 mt-1">
                      {formatINR(getOriginalPrice(estimatedTotal))}
                    </div>
                    <div className="text-4xl font-black font-sans text-emerald-400 mt-0.5">
                      {formatINR(estimatedTotal)}
                      <span className="text-xs text-slate-400 font-normal ml-2">INR (approx.)</span>
                    </div>
                    <span className="inline-block mt-2 px-2 py-0.5 rounded-md bg-amber-400 text-navy-950 text-[10px] font-black">
                      {SITE_DISCOUNT_PERCENT}% OFF · Final quote via sales
                    </span>
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 flex items-center gap-1 shrink-0">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Instant Quote</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400 space-y-1.5">
                  <div className="flex justify-between">
                    <span>Selected Category:</span>
                    <span className="text-white font-medium">{websiteType} ({pagesCount})</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Features Included:</span>
                    <span className="text-white font-medium">{selectedFeatures.length} Features</span>
                  </div>
                  <div className="flex justify-between">
                    <span>WhatsApp Direct Tech Support:</span>
                    <span className="text-emerald-400 font-bold">Included</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                Opens WhatsApp with your estimate. Our sales team will reply with the final quotation — custom requirements welcome.
              </p>
            </div>
          )}

        </div>

        {/* Footer Controls */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              Back
            </button>
          ) : (
            <span />
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/25 transition-transform hover:scale-105"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Get Final Quote on WhatsApp</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
