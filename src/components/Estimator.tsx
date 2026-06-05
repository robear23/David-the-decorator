"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check } from "lucide-react";

export default function Estimator() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    projectType: "",
    rooms: "",
    timeline: "",
    name: "",
    phone: "",
    email: ""
  });

  const handleSelect = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
    setTimeout(() => setStep(step + 1), 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(5); // Success step
  };

  return (
    <section id="estimator" className="py-24 bg-brand-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-200 rounded-full blur-[100px] opacity-30 -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
          
          <div>
            <span className="text-accent-600 font-bold tracking-wider uppercase text-sm mb-4 block">Interactive Quote Builder</span>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-brand-900 tracking-tight leading-tight">
              Get an <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-accent-600">Instant Estimate</span>
            </h2>
            <p className="text-xl text-brand-600 mb-10 leading-relaxed max-w-2xl">
              Skip the wait. Tell us a bit about your project and we'll get back to you with a competitive, no-obligation quote tailored to your exact needs.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-accent-600 font-extrabold text-xl shrink-0 border border-brand-100">1</div>
                <div>
                  <h4 className="text-2xl font-bold mb-2 text-brand-900">Tell us what you need</h4>
                  <p className="text-brand-600 text-lg">Select the scope of work.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-accent-600 font-extrabold text-xl shrink-0 border border-brand-100">2</div>
                <div>
                  <h4 className="text-2xl font-bold mb-2 text-brand-900">Provide your details</h4>
                  <p className="text-brand-600 text-lg">So we know where to send the quote.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-accent-600 font-extrabold text-xl shrink-0 border border-brand-100">3</div>
                <div>
                  <h4 className="text-2xl font-bold mb-2 text-brand-900">Get your estimate</h4>
                  <p className="text-brand-600 text-lg">We'll review and get back to you within 24 hours.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Form */}
          <div className="bg-white rounded-[2rem] p-8 md:p-14 shadow-2xl border border-brand-100 relative min-h-[500px]">
            
            {/* Progress Bar */}
            {step < 5 && (
              <div className="mb-10">
                <div className="flex justify-between text-sm font-bold text-brand-400 mb-3 uppercase tracking-wider">
                  <span>Step {step} of 4</span>
                  <span>{Math.round((step / 4) * 100)}%</span>
                </div>
                <div className="w-full bg-brand-100 h-3 rounded-full overflow-hidden">
                  <div 
                    className="bg-accent-500 h-full transition-all duration-500 ease-out"
                    style={{ width: `${(step / 4) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="relative">
              <AnimatePresence mode="wait">
                
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-3xl font-bold mb-8 text-brand-900">What type of work do you need?</h3>
                    {['Interior Painting', 'Exterior Painting', 'Wallpapering', 'Full House Redecoration'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleSelect('projectType', opt)}
                        className="w-full text-left px-8 py-5 rounded-2xl border-2 border-brand-100 hover:border-accent-500 hover:bg-accent-50 transition-all font-bold text-xl flex justify-between items-center group text-brand-800"
                      >
                        {opt}
                        <ChevronRight className="text-brand-300 group-hover:text-accent-500 transition-colors" size={24} />
                      </button>
                    ))}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-3xl font-bold mb-8 text-brand-900">How many rooms?</h3>
                    {['Just one room', '2-3 rooms', '4-5 rooms', 'Whole property'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleSelect('rooms', opt)}
                        className="w-full text-left px-8 py-5 rounded-2xl border-2 border-brand-100 hover:border-accent-500 hover:bg-accent-50 transition-all font-bold text-xl flex justify-between items-center group text-brand-800"
                      >
                        {opt}
                        <ChevronRight className="text-brand-300 group-hover:text-accent-500 transition-colors" size={24} />
                      </button>
                    ))}
                    <button onClick={() => setStep(1)} className="text-brand-400 mt-6 font-semibold hover:text-brand-600 transition-colors">Back</button>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-3xl font-bold mb-8 text-brand-900">When do you want to start?</h3>
                    {['As soon as possible', 'Within 1-2 weeks', 'Within a month', 'Flexible'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleSelect('timeline', opt)}
                        className="w-full text-left px-8 py-5 rounded-2xl border-2 border-brand-100 hover:border-accent-500 hover:bg-accent-50 transition-all font-bold text-xl flex justify-between items-center group text-brand-800"
                      >
                        {opt}
                        <ChevronRight className="text-brand-300 group-hover:text-accent-500 transition-colors" size={24} />
                      </button>
                    ))}
                    <button onClick={() => setStep(2)} className="text-brand-400 mt-6 font-semibold hover:text-brand-600 transition-colors">Back</button>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="text-3xl font-bold mb-8 text-brand-900">Where should we send your quote?</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <input type="text" required placeholder="Your Name" className="w-full px-6 py-5 rounded-2xl border-2 border-brand-100 focus:border-accent-500 focus:ring-0 outline-none transition-colors text-lg font-medium" />
                      </div>
                      <div>
                        <input type="tel" required placeholder="Phone Number" className="w-full px-6 py-5 rounded-2xl border-2 border-brand-100 focus:border-accent-500 focus:ring-0 outline-none transition-colors text-lg font-medium" />
                      </div>
                      <div>
                        <input type="email" placeholder="Email Address (Optional)" className="w-full px-6 py-5 rounded-2xl border-2 border-brand-100 focus:border-accent-500 focus:ring-0 outline-none transition-colors text-lg font-medium" />
                      </div>
                      <button type="submit" className="w-full bg-accent-600 hover:bg-accent-700 text-white font-bold py-5 rounded-2xl text-xl transition-all shadow-lg hover:shadow-xl mt-4">
                        Get My Quote Now
                      </button>
                    </form>
                    <button onClick={() => setStep(3)} className="text-brand-400 mt-6 font-semibold hover:text-brand-600 transition-colors">Back</button>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                      <Check size={48} strokeWidth={3} />
                    </div>
                    <h3 className="text-4xl font-extrabold mb-4 text-brand-900">Request Received!</h3>
                    <p className="text-xl text-brand-600 mb-10 leading-relaxed">
                      Thanks for reaching out. We've received your details and will call you shortly to discuss your project and provide an accurate quote.
                    </p>
                    <button onClick={() => setStep(1)} className="text-accent-600 font-bold text-lg hover:text-accent-800 transition-colors">
                      Submit another request
                    </button>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
