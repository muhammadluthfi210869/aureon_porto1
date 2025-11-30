import { motion } from 'framer-motion';

const TheAlibi = () => {
    const specs = [
        {
            label: "ORIGIN",
            value: "Tuscan Vachetta",
            note: "Disamak nabati 6 minggu untuk aroma tanah yang khas."
        },
        {
            label: "CRAFT",
            value: "Blind Tufting",
            note: "Tanpa jahitan terlihat. Gelombang presisi namun organik."
        },
        {
            label: "FINISH",
            value: "Matte Aniline",
            note: "Pori-pori kulit bernapas. Menyesuaikan suhu tubuh."
        }
    ];

    return (
        <section className="w-full bg-obsidian-base py-20 border-y border-obsidian-text/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-obsidian-text/10">
                    {specs.map((spec, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="py-12 md:py-0 md:px-12 text-center"
                        >
                            <span className="text-obsidian-muted text-xs tracking-[0.2em] uppercase block mb-6">
                                {spec.label}
                            </span>
                            <h4 className="text-2xl md:text-3xl text-obsidian-text font-serif mb-4">
                                {spec.value}
                            </h4>
                            <p className="text-obsidian-muted text-sm font-light leading-relaxed max-w-xs mx-auto">
                                {spec.note}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TheAlibi;
