import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Baby } from 'lucide-react';

const trampolinePlans = [
    {
        name: 'Weekdays Standard',
        type: 'Weekdays',
        duration: '60 Mins',
        price: '₹500',
        features: ['Access to all Trampoline Zones', 'Standard Access', 'Locker access'],
        highlight: false
    },
    {
        name: 'Weekends Special',
        type: 'Weekends / Holidays',
        duration: '60 Mins',
        price: '₹600',
        features: ['Access to all Trampoline Zones', 'Peak Time Access', 'Locker access'],
        highlight: true
    },
    {
        name: 'Extended Weekdays',
        type: 'Weekdays',
        duration: '90 Mins',
        price: '₹700',
        features: ['Extra 30 Mins', 'Access to all Trampoline Zones', 'Locker access'],
        highlight: false
    },
    {
        name: 'Extended Weekends',
        type: 'Weekends / Holidays',
        duration: '90 Mins',
        price: '₹800',
        features: ['Extra 30 Mins', 'Peak Time Access', 'Locker access'],
        highlight: true
    }
];

const softPlayPlans = [
    {
        name: 'Tiny Tots Weekday',
        type: 'Weekdays',
        duration: '60 Mins',
        price: '₹350',
        features: ['Safe Soft Play Area', 'Parent Supervision', 'Ball Pit Access'],
        highlight: false
    },
    {
        name: 'Tiny Tots Weekend',
        type: 'Weekends / Holidays',
        duration: '60 Mins',
        price: '₹450',
        features: ['Safe Soft Play Area', 'Parent Supervision', 'Ball Pit Access'],
        highlight: true
    },
    {
        name: 'Extended Fun Weekday',
        type: 'Weekdays',
        duration: '90 Mins',
        price: '₹450',
        features: ['Extra Play Time', 'Safe Soft Play Area', 'Ball Pit Access'],
        highlight: false
    },
    {
        name: 'Extended Fun Weekend',
        type: 'Weekends / Holidays',
        duration: '90 Mins',
        price: '₹550',
        features: ['Extra Play Time', 'Safe Soft Play Area', 'Ball Pit Access'],
        highlight: true
    }
];

import MarqueeHeadline from './MarqueeHeadline';

const Pricing = () => {
    const [activeTab, setActiveTab] = useState('trampoline');

    const currentPlans = activeTab === 'trampoline' ? trampolinePlans : softPlayPlans;

    return (
        <section id="pricing" className="py-20 transition-colors duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-pink/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

            <div className="w-full mb-16 relative z-10">
                <MarqueeHeadline text="Packages & Passes" direction="left" className="bg-brand-purple/10 border-y border-brand-purple/20" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-12">
                    <p className="text-slate-600 dark:text-slate-400 text-lg">Choose the perfect session for you or your little ones.</p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="bg-white dark:bg-slate-900 p-1 rounded-full inline-flex border border-slate-200 dark:border-slate-800 shadow-sm">
                        <button
                            onClick={() => setActiveTab('trampoline')}
                            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'trampoline'
                                ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/25'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            <Star size={18} />
                            TRAMPOLINE ADULT
                        </button>
                        <button
                            onClick={() => setActiveTab('softplay')}
                            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === 'softplay'
                                ? 'bg-accent-pink text-white shadow-lg shadow-accent-pink/25'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            <Baby size={18} />
                            SOFT PLAY (Below 5 Years)
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {currentPlans.map((plan, index) => (
                        <motion.div
                            key={`${activeTab}-${index}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{
                                scale: 1.05,
                                translateY: -10,
                                zIndex: 10
                            }}
                            transition={{ duration: 0.3 }}
                            className={`relative bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-all ${plan.highlight
                                ? activeTab === 'trampoline' ? 'border-brand-purple shadow-brand-purple/10' : 'border-accent-pink shadow-accent-pink/10'
                                : 'border-slate-100 dark:border-transparent hover:border-neon-green hover:shadow-neon-green/50 dark:hover:border-yellow-400 dark:hover:shadow-yellow-400/20'
                                }`}
                        >
                            {/* Type Badge */}
                            <div className={`mb-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${plan.type.includes('Weekend')
                                ? 'bg-yellow-400 text-black'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                }`}>
                                {plan.type}
                            </div>

                            <h3 className="text-slate-900 dark:text-white font-bold text-xl mb-1">{plan.duration}</h3>
                            <div className="text-slate-500 dark:text-slate-400 text-sm mb-4">{plan.name}</div>

                            <div className={`text-3xl font-extrabold mb-6 ${activeTab === 'trampoline' ? 'text-brand-blue' : 'text-accent-pink'
                                }`}>
                                {plan.price}
                            </div>

                            <ul className="space-y-3 mb-8 w-full text-left">
                                {plan.features.map((feat, i) => (
                                    <li key={i} className="flex items-start text-slate-600 dark:text-slate-400 text-sm">
                                        <Check size={16} className={`mr-2 mt-0.5 ${plan.highlight ? 'text-accent-lime' : 'text-slate-400 dark:text-slate-500'
                                            }`} />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-xl font-bold text-sm transition-colors mt-auto ${activeTab === 'trampoline'
                                ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-brand-blue hover:text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-accent-pink hover:text-white'
                                }`}>
                                Select Pass
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
