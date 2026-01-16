import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Ballpit from './Ballpit';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900">
            {/* Ballpit Background */}
            <div className="absolute inset-0 z-0">
                <Ballpit
                    count={200}
                    colors={['#2563EB', '#7E22CE', '#A3E635', '#EC4899']} // Brand colors: Blue, Purple, Lime, Pink
                    gravity={0.5}
                    friction={0.9975}
                    wallBounce={0.95}
                    followCursor={true}
                />
                {/* Dark Overlay (lighter than before to see the balls) */}
                <div className="absolute inset-0 bg-slate-900/40 pointer-events-none" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 font-sans"
                >
                    NASHIK'S NEWEST <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-accent-pink">
                        JUMP ZONE
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-slate-200 text-xl md:text-2xl mb-10 font-medium"
                >
                    Located at Pathardi Phata, Nashik.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                >
                    <button className="px-8 py-4 border-2 border-white text-white font-bold text-lg rounded-full hover:bg-white hover:text-slate-900 transition-all transform hover:scale-105">
                        View Activities
                    </button>
                    <button className="px-8 py-4 bg-accent-pink text-white font-bold text-lg rounded-full shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all transform hover:scale-105 flex items-center gap-2">
                        Get Tickets <ArrowRight size={20} />
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
