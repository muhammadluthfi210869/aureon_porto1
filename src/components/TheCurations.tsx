import { motion } from 'framer-motion';

const TheCurations = () => {
    return (
        <section className="w-full bg-obsidian-base museum-spacing">
            {/* Block A: Bespoke Commission */}
            <div className="grid grid-cols-1 md:grid-cols-2 w-full min-h-[80vh]">
                <div className="relative h-[50vh] md:h-auto overflow-hidden group">
                    <img
                        src="/assets/obsidian_macro_texture.png"
                        alt="Bespoke Leather Detail"
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                </div>
                <div className="flex flex-col justify-center px-8 py-16 md:p-24 border-b md:border-b-0 md:border-r border-obsidian-text/10 md:order-last">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-obsidian-accent text-xs tracking-[0.2em] uppercase mb-4 block">Service 01</span>
                        <h3 className="text-3xl md:text-5xl text-obsidian-text mb-8 italic">Bespoke Commission</h3>
                        <p className="text-obsidian-muted font-light leading-relaxed max-w-md">
                            Kami tidak menyetok barang. Setiap sofa dijahit tangan menyesuaikan anatomi dan karakter ruang pribadi Anda.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Block B: Spatial Curation */}
            <div className="grid grid-cols-1 md:grid-cols-2 w-full min-h-[80vh]">
                <div className="flex flex-col justify-center px-8 py-16 md:p-24 border-t md:border-t-0 md:border-l border-obsidian-text/10 order-last md:order-first">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-obsidian-accent text-xs tracking-[0.2em] uppercase mb-4 block">Service 02</span>
                        <h3 className="text-3xl md:text-5xl text-obsidian-text mb-8 italic">Spatial Curation</h3>
                        <p className="text-obsidian-muted font-light leading-relaxed max-w-md">
                            Layanan penataan interior untuk menciptakan 'Dark Sanctuary' yang kohesif, bukan sekadar menaruh barang.
                        </p>
                    </motion.div>
                </div>
                <div className="relative h-[50vh] md:h-auto overflow-hidden group order-first md:order-last">
                    <img
                        src="/assets/obsidian_craftsmanship_detail.png"
                        alt="Spatial Curation Detail"
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                </div>
            </div>
        </section>
    );
};

export default TheCurations;
