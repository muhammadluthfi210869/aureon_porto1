import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TheMasterpiece = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

    return (
        <section ref={containerRef} className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden">
            <motion.div
                style={{ y }}
                className="absolute inset-0 w-full h-[120%]"
            >
                <img
                    src="/assets/obsidian_lifestyle_glass.png"
                    alt="The Menteng Collection Masterpiece"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
            </motion.div>

            <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-10">
                <p className="text-obsidian-text text-xs md:text-sm tracking-[0.3em] uppercase font-light bg-obsidian-base/80 backdrop-blur-sm px-4 py-2 border border-obsidian-text/10">
                    The Menteng Collection
                </p>
            </div>
        </section>
    );
};

export default TheMasterpiece;
