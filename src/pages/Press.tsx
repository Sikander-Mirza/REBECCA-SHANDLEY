import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PhotoGrid, { type GridImage } from "@/components/PhotoGrid";

// ---- Import your images here ----
// Example (replace with your real file names/paths):
// BLUR
import blur1 from "@/assets/BLUR.1.jpg";
import blur2 from "@/assets/BLUR.2.jpg";
import blur3 from "@/assets/BLUR.3.jpg";
import blur4 from "@/assets/BLUR.4.jpg";
import blur5 from "@/assets/BLUR.5.jpg";
import blur6 from "@/assets/BLUR.6.jpg";
import blur7 from "@/assets/BLUR.7.jpg";
import blur8 from "@/assets/BLUR.8.jpg";
import blur9 from "@/assets/BLUR.9.png";

// Women’s Fitness
import wf1 from "@/assets/WomensFitness.1.jpeg";
import wf2 from "@/assets/WomensFitness.2.jpeg";
import wf3 from "@/assets/WomensFitness.3.jpeg";
import wf4 from "@/assets/WomensFitness.4.jpeg";
import wf5 from "@/assets/WomensFitness.5.jpeg";
import wf51 from "@/assets/WomensFitness.5.1.jpeg";
import wf6 from "@/assets/WomensFitness.6.jpeg";
import wf7 from "@/assets/WomensFitness.7.jpeg";

// Selin
import selin1 from "@/assets/Selin1.png";
import selin2 from "@/assets/Selin2.png";
import selin3 from "@/assets/Selin3.png";
import selin4 from "@/assets/Selin4.png";
import selin5 from "@/assets/Selin5.png";

const Press = () => {
  const blurImages: GridImage[] = [
    { src: blur1, alt: "BLUR Magazine feature" },
    { src: blur2, alt: "BLUR Magazine feature" },
    { src: blur3, alt: "BLUR Magazine feature" },
    { src: blur4, alt: "BLUR Magazine feature" },
    { src: blur5, alt: "BLUR Magazine feature" },
    { src: blur6, alt: "BLUR Magazine feature" },
    { src: blur7, alt: "BLUR Magazine feature" },
    { src: blur8, alt: "BLUR Magazine feature" },
    { src: blur9, alt: "BLUR Magazine feature" },
  ];

  const womensFitnessImages: GridImage[] = [
    { src: wf1, alt: "Women’s Fitness Magazine feature" },
    { src: wf2, alt: "Women’s Fitness Magazine feature" },
    { src: wf3, alt: "Women’s Fitness Magazine feature" },
    { src: wf4, alt: "Women’s Fitness Magazine feature" },
    { src: wf5, alt: "Women’s Fitness Magazine feature" },
    { src: wf51, alt: "Women’s Fitness Magazine feature" },
    { src: wf6, alt: "Women’s Fitness Magazine feature" },
    { src: wf7, alt: "Women’s Fitness Magazine feature" },
  ];

  const selinImages: GridImage[] = [
    { src: selin1, alt: "Selin Magazine feature" },
    { src: selin2, alt: "Selin Magazine feature" },
    { src: selin3, alt: "Selin Magazine feature" },
    { src: selin4, alt: "Selin Magazine feature" },
    { src: selin5, alt: "Selin Magazine feature" },
  ];

  return (
    <Layout>
      {/* Page Title */}
      <section className="page-section">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="heading-display mb-10"
          >
            PRESS
          </motion.h1>
        </div>
      </section>

      {/* Editorial Features */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 pb-24 space-y-16">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="heading-display text-2xl md:text-3xl tracking-[0.2em] text-center"
        >
          Editorial Features
        </motion.h2>

        {/* BLUR */}
        <div className="space-y-6">
          <h3 className="font-display text-sm md:text-base tracking-[0.35em] uppercase text-center">
            BLUR Magazine
          </h3>
          <PhotoGrid images={blurImages} columns={3} featuredFirst={false} />
        </div>

        {/* Women’s Fitness */}
        <div className="space-y-6">
          <h3 className="font-display text-sm md:text-base tracking-[0.35em] uppercase text-center">
            Women’s Fitness Magazine
          </h3>
          <PhotoGrid images={womensFitnessImages} columns={3} featuredFirst={false} />
        </div>

        {/* Selin */}
        <div className="space-y-6">
          <h3 className="font-display text-sm md:text-base tracking-[0.35em] uppercase text-center">
            Selin Magazine
          </h3>
          <PhotoGrid images={selinImages} columns={3} featuredFirst={false} />
        </div>
      </section>
    </Layout>
  );
};

export default Press;