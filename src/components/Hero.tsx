import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden">
            {/* Background Video with Parallax */}
            <motion.div
                style={{ y }}
                className="absolute inset-0 w-full h-full"
            >
                <div className="absolute inset-0 bg-obsidian-base/20 z-10" /> {/* Dimming overlay */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="/assets/obsidian_hero_loop.mp4" type="video/mp4" />
                    {/* Fallback for development if video missing */}
                    <div className="w-full h-full bg-neutral-900" />
                </video>
            </motion.div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-hero-gradient z-20 pointer-events-none" />

            {/* Content */}
            <motion.div
                style={{ opacity }}
                className="absolute bottom-0 left-0 p-8 md:p-20 z-30 w-full max-w-4xl"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="text-5xl md:text-[5rem] leading-[0.9] uppercase text-obsidian-text mb-6"
                >
                    Silence in <br />
                    <span className="italic">the Shadows.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                    className="text-obsidian-muted text-sm md:text-base tracking-[0.2em] uppercase font-light"
                >
                    A study of masculine silence in Menteng.
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Hero;
