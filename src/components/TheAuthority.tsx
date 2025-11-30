import { motion } from 'framer-motion';

const TheAuthority = () => {
    return (
        <section className="w-full bg-obsidian-lighter museum-spacing flex items-center justify-center px-6">
            <div className="max-w-3xl text-center">
                <motion.blockquote
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="mb-12"
                >
                    <p className="text-xl md:text-3xl text-obsidian-text font-serif italic leading-relaxed">
                        “Obsidian Lounge mengubah definisi kemewahan dari 'Memamerkan' menjadi 'Menyembunyikan'. Privasi adalah emas baru.”
                    </p>
                </motion.blockquote>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                >
                    <cite className="not-italic">
                        <span className="block text-obsidian-text text-sm tracking-[0.2em] uppercase font-medium mb-1">
                            Hendra Gunawan
                        </span>
                        <span className="block text-obsidian-muted text-xs tracking-widest uppercase font-light">
                            Senior Architect
                        </span>
                    </cite>
                </motion.div>
            </div>
        </section>
    );
};

export default TheAuthority;
