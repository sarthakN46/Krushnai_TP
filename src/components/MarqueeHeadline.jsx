import { motion } from 'framer-motion';

const MarqueeHeadline = ({ text, direction = 'left', className = '' }) => {
    const marqueeVariants = {
        animate: {
            x: direction === 'left' ? [0, -1000] : [-1000, 0],
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 20,
                    ease: "linear",
                },
            },
        },
    };

    return (
        <div className={`overflow-hidden whitespace-nowrap py-4 bg-brand-purple/20 dark:bg-brand-purple/20 border-y border-brand-purple/50 dark:border-brand-purple/50 ${className}`}>
            <motion.div
                className="inline-block"
                variants={marqueeVariants}
                animate="animate"
            >
                {/* Repeat text multiple times to ensure continuous scroll */}
                {[...Array(10)].map((_, i) => (
                    <span key={i} className="mx-8 text-4xl md:text-6xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-neon-orange to-neon-green dark:from-brand-blue dark:to-accent-pink tracking-widest">
                        {text}
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

export default MarqueeHeadline;
