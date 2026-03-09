import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CreditCard, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Wallet, 
  TrendingUp, 
  ShoppingBag, 
  GraduationCap,
  ExternalLink,
  Loader2,
  Target,
  Zap,
  ShieldCheck,
  RefreshCcw,
  Sparkles,
  Search
} from 'lucide-react';
import { UserProfile, CardRecommendation } from './types';
import { getRecommendations } from './services/geminiService';
import Chatbot from './components/Chatbot';

const CATEGORIES = [
  { id: 'fresh_graduate', label: 'Fresh Graduate', icon: GraduationCap, description: 'Starting your career with entry-level income.' },
  { id: 'benefit_seeker', label: 'Benefit Seeker', icon: TrendingUp, description: 'Maximize cashback, rewards, or air miles.' },
  { id: 'big_spender', label: 'Big Spender', icon: ShoppingBag, description: 'Planning large purchases or high monthly spend.' },
];

const SPENDING_OPTIONS = [
  'Groceries', 'Dining', 'Petrol', 'Online Shopping', 'Utilities', 'Travel', 'Entertainment'
];

export default function App() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    category: 'fresh_graduate',
    monthlyIncome: 3000,
    spendingHabits: [],
    primaryGoal: ''
  });
  const [recommendations, setRecommendations] = useState<CardRecommendation[]>([]);
  const [otherHabit, setOtherHabit] = useState('');
  const [showOtherInput, setShowOtherInput] = useState(false);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const finalHabits = [...profile.spendingHabits];
      if (showOtherInput && otherHabit.trim()) {
        finalHabits.push(otherHabit.trim());
      }
      const results = await getRecommendations({ ...profile, spendingHabits: finalHabits });
      setRecommendations(results);
      setStep(4);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSpending = (habit: string) => {
    setProfile(p => ({
      ...p,
      spendingHabits: p.spendingHabits.includes(habit)
        ? p.spendingHabits.filter(h => h !== habit)
        : [...p.spendingHabits, habit]
    }));
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <CreditCard className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight">RinggitAI</h1>
          </div>
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">
            Malaysia Edition
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-16 px-6 relative z-0">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div 
              key="step0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-20"
            >
              {/* Hero Section */}
              <div className="text-center space-y-8 py-12 pt-20">
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
                  >
                    <Sparkles className="w-4 h-4" /> AI-Powered Credit Card Matching
                  </motion.div>
                  <h2 className="text-6xl font-light tracking-tight text-slate-900 leading-[1.1]">
                    Stop guessing. <br />
                    <span className="font-semibold italic text-emerald-700 underline decoration-emerald-200 underline-offset-8">Find your perfect</span> <br />
                    Malaysian credit card.
                  </h2>
                  <p className="text-slate-500 text-xl max-w-2xl mx-auto leading-relaxed">
                    We analyze thousands of data points from RinggitPlus to match your unique spending habits with the highest-value rewards in Malaysia.
                  </p>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <button 
                    onClick={handleNext}
                    className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-semibold hover:bg-slate-800 transition-all flex items-center gap-2 shadow-2xl shadow-emerald-200/50 text-lg group"
                  >
                    Get Your Match <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Takes less than 2 minutes</p>
                </div>
              </div>

              {/* How it Works */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                    <Target className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg">1. Build Profile</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">Tell us about your monthly income and where you spend most (Groceries, Petrol, Dining).</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg">2. AI Analysis</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">Our Gemini-powered engine scans the latest card benefits and T&Cs from RinggitPlus.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
                    <Search className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-lg">3. Get Recommendations</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">Receive a curated list of top 3 cards with personalized justifications for your lifestyle.</p>
                </div>
              </div>

              {/* Why RinggitAI */}
              <div className="bg-slate-900 rounded-[40px] p-12 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <h3 className="text-3xl font-bold leading-tight">Why use RinggitAI?</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <div className="mt-1 bg-emerald-500/20 p-1 rounded-full">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div>
                          <span className="font-semibold block">Unbiased Recommendations</span>
                          <span className="text-slate-400 text-sm">We don't favor banks. We favor your wallet.</span>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="mt-1 bg-emerald-500/20 p-1 rounded-full">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div>
                          <span className="font-semibold block">Always Up-to-Date</span>
                          <span className="text-slate-400 text-sm">Real-time data matching with RinggitPlus card database.</span>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="mt-1 bg-emerald-500/20 p-1 rounded-full">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div>
                          <span className="font-semibold block">Malaysian Context</span>
                          <span className="text-slate-400 text-sm">Built specifically for the MYR financial landscape.</span>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                        <ShieldCheck className="text-white w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-bold">Trusted by Malaysians</div>
                        <div className="text-xs text-slate-400">Powered by Gemini 3.1 Pro</div>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm italic leading-relaxed">
                      "Finally, a tool that actually understands that I spend more on groceries than travel. The recommendation was spot on!"
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="w-6 h-6 bg-slate-700 rounded-full" />
                      <span className="text-xs font-medium text-slate-400">Ahmad Z., Kuala Lumpur</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Step 1 of 3</span>
                <h3 className="text-3xl font-semibold">Who are you?</h3>
                <p className="text-slate-500">Select the category that best describes your current situation.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setProfile({ ...profile, category: cat.id as any });
                      handleNext();
                    }}
                    className={`p-6 rounded-2xl border-2 text-left transition-all ${
                      profile.category === cat.id 
                        ? 'border-emerald-600 bg-emerald-50/50 ring-4 ring-emerald-100' 
                        : 'border-white bg-white hover:border-slate-200'
                    }`}
                  >
                    <cat.icon className={`w-8 h-8 mb-4 ${profile.category === cat.id ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <div className="font-semibold text-lg mb-1">{cat.label}</div>
                    <div className="text-sm text-slate-500 leading-relaxed">{cat.description}</div>
                  </button>
                ))}
              </div>
              <div className="flex justify-start">
                <button onClick={handleBack} className="text-slate-500 flex items-center gap-1 hover:text-slate-900">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Step 2 of 3</span>
                <h3 className="text-3xl font-semibold">Financial Profile</h3>
                <p className="text-slate-500">Your monthly income helps us filter cards you're eligible for.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-700">Monthly Gross Income (RM)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">RM</span>
                    <input 
                      type="number" 
                      value={profile.monthlyIncome}
                      onChange={(e) => setProfile({ ...profile, monthlyIncome: Number(e.target.value) })}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-xl font-semibold"
                      placeholder="e.g. 3000"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-700">Primary Financial Goal</label>
                  <input 
                    type="text" 
                    value={profile.primaryGoal}
                    onChange={(e) => setProfile({ ...profile, primaryGoal: e.target.value })}
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    placeholder="e.g. Save on petrol, collect air miles, or 0% installments"
                  />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <button onClick={handleBack} className="text-slate-500 flex items-center gap-1 hover:text-slate-900">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
                <button 
                  onClick={handleNext}
                  disabled={!profile.monthlyIncome || !profile.primaryGoal}
                  className="bg-slate-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Step 3 of 3</span>
                <h3 className="text-3xl font-semibold">Spending Habits</h3>
                <p className="text-slate-500">Where do you spend the most? Select all that apply.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {SPENDING_OPTIONS.map((habit) => (
                  <button
                    key={habit}
                    onClick={() => toggleSpending(habit)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      profile.spendingHabits.includes(habit)
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-700 font-semibold'
                        : 'border-white bg-white hover:border-slate-200 text-slate-600'
                    }`}
                  >
                    {habit}
                  </button>
                ))}
                <button
                  onClick={() => setShowOtherInput(!showOtherInput)}
                  className={`p-4 rounded-xl border-2 text-center transition-all ${
                    showOtherInput
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-700 font-semibold'
                      : 'border-white bg-white hover:border-slate-200 text-slate-600'
                  }`}
                >
                  Other
                </button>
              </div>

              <AnimatePresence>
                {showOtherInput && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                      <label className="block text-sm font-medium text-slate-700">Custom Category</label>
                      <input 
                        type="text" 
                        value={otherHabit}
                        onChange={(e) => setOtherHabit(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                        placeholder="e.g. Subscriptions, Charity, etc."
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-between items-center pt-4">
                <button onClick={handleBack} className="text-slate-500 flex items-center gap-1 hover:text-slate-900">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={loading || (profile.spendingHabits.length === 0 && !otherHabit.trim())}
                  className="bg-emerald-600 text-white px-10 py-4 rounded-xl font-semibold hover:bg-emerald-700 disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-emerald-100"
                >
                  {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing...</> : 'Get Recommendations'}
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 pb-20"
            >
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                  <CheckCircle2 className="w-4 h-4" /> Analysis Complete
                </div>
                <h3 className="text-4xl font-bold">Your Top Recommendations</h3>
                <p className="text-slate-500">Based on your RM {profile.monthlyIncome} income and {profile.category.replace('_', ' ')} status.</p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {recommendations.map((card, idx) => (
                  <motion.div 
                    key={card.cardName}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row"
                  >
                    <div className="bg-slate-900 md:w-1/3 flex flex-col justify-between text-white relative overflow-hidden">
                      <div className="absolute inset-0 opacity-20">
                        <img 
                          src={card.cardImageURL} 
                          alt={card.cardName} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-8 relative z-10 flex flex-col h-full justify-between">
                        <div>
                          <div className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">{card.bank}</div>
                          <h4 className="text-2xl font-bold leading-tight mb-4">{card.cardName}</h4>
                        </div>
                        <div className="space-y-2">
                          <div className="text-xs text-slate-400 uppercase">Min. Income</div>
                          <div className="text-xl font-semibold">RM {card.minimumIncome.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                    <div className="p-8 md:w-2/3 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="space-y-3">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Key Benefits</h5>
                            <ul className="space-y-2">
                              {card.keyBenefits.map((benefit, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                                  {benefit}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="space-y-3">
                            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Description</h5>
                            <p className="text-sm text-slate-600 leading-relaxed">{card.cardBenefitsDescription}</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Annual Fee</h5>
                          <p className="text-sm text-slate-600">{card.annualFee}</p>
                          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-4">Why this card?</h5>
                          <p className="text-sm text-slate-600 italic leading-relaxed">"{card.whyThisCard}"</p>
                        </div>
                      </div>
                      <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                        <a 
                          href={card.ringgitPlusUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-emerald-600 font-semibold flex items-center gap-1 hover:underline text-sm"
                        >
                          View on RinggitPlus <ExternalLink className="w-4 h-4" />
                        </a>
                        <button className="bg-slate-900 text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-slate-800 transition-all">
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-center pt-8">
                <button 
                  onClick={() => setStep(0)}
                  className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-medium transition-all"
                >
                  <RefreshCcw className="w-4 h-4" /> Start Over
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 px-6 border-t border-slate-200 mt-auto">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-slate-400">
            <CreditCard className="w-4 h-4" />
            <span className="text-sm font-medium">RinggitAI</span>
          </div>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Recommendations are generated by AI using RinggitPlus as a reference. Always verify terms and conditions on the official bank or RinggitPlus website before applying.
          </p>
        </div>
      </footer>
      <Chatbot />
    </div>
  );
}
