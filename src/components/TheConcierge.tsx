import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const TheConcierge = () => {
    return (
        <section className="relative w-full bg-obsidian-base py-32 md:py-48 px-6 flex flex-col items-center justify-center text-center">
            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-6xl text-obsidian-text font-serif mb-12"
            >
                Claim Your Silence.
            </motion.h2>

            <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(227, 218, 201, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border border-obsidian-text text-obsidian-text text-sm tracking-[0.2em] uppercase transition-colors duration-300 hover:bg-obsidian-text hover:text-obsidian-base"
            >
                Request Private Catalog
            </motion.button>

            {/* Sticky WhatsApp Icon */}
            <motion.a
                href="#"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2, duration: 1 }}
                className="fixed bottom-8 right-8 z-50 flex items-center gap-3 group cursor-pointer"
            >
                <span className="hidden md:block text-obsidian-text text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-obsidian-base px-2 py-1">
                    Concierge
                </span>
                <div className="w-12 h-12 rounded-full border border-obsidian-text/20 bg-obsidian-base flex items-center justify-center text-obsidian-text transition-all duration-300 group-hover:border-obsidian-text group-hover:bg-obsidian-text group-hover:text-obsidian-base">
                    <MessageCircle size={20} strokeWidth={1.5} />
                </div>
            </motion.a>
        </section>
    );
};

export default TheConcierge;
