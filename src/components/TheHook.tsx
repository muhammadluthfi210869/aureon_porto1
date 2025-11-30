import { motion } from 'framer-motion';

const TheHook = () => {
    return (
        <section className="relative w-full bg-obsidian-base museum-spacing flex items-center justify-center px-6">
            <div className="max-w-[700px] text-center">
                <motion.blockquote
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="text-2xl md:text-4xl font-serif italic text-obsidian-text leading-relaxed"
                >
                    “Bagi sebagian orang, hitam adalah ketiadaan cahaya.
                    Bagi kami, hitam adalah kanvas untuk keintiman.
                    Koleksi ini menolak kebisingan, menyisakan ruang
                    hanya untuk Anda dan pikiran Anda.”
                </motion.blockquote>
            </div>
        </section>
    );
};

export default TheHook;
