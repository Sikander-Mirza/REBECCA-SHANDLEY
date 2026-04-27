import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PhotoGrid from "@/components/PhotoGrid";
import heroImage from "@/assets/homebanner.jpg";
import portfolio1 from "@/assets/b-01.jpg";
import portfolio2 from "@/assets/b-03.jpg";
// import portfolio3 from "@/assets/b-05.jpg";
import pageant1 from "@/assets/b-04.jpg";
// import event1 from "@/assets/b-06.jpg";
import portfolio4 from "@/assets/b-07.jpg";
import portfolio5 from "@/assets/b-08.jpg"; 
import portfolio6 from "@/assets/b-09.jpg"; 

const Index = () => { 
  const featuredImages = [
    { src: portfolio1, alt: "Editorial fashion" },
    { src: portfolio2, alt: "Studio portrait" },
    { src: pageant1, alt: "Pageant evening wear" },
    // { src: portfolio3, alt: "Lifestyle editorial" },
    // { src: event1, alt: "Gala event" },
      { src: portfolio4, alt: "Gala event" },
    { src: portfolio5, alt: "Gala event" },
    { src: portfolio6, alt: "Gala event" },

  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[70vh] md:h-[85vh] overflow-hidden">
        <img
          src={heroImage}
          alt="Featured runway photo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/20" />
        <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, delay: 0.3 }}
  className="absolute inset-0 flex flex-col items-center justify-center text-primary-foreground px-4 text-center"
>
  <h1 className="heading-display whitespace-nowrap text-[clamp(28px,7vw,96px)] tracking-[0.2em]">
    Rebecca Shandley
  </h1>

  <p className="mt-4 max-w-[92vw] text-center px-4 text-[clamp(10px,2.4vw,14px)] tracking-[0.35em] uppercase font-body opacity-80">
  Model · Miss Supranational Australia · CEO · Philanthropist
</p>
</motion.div>
      </section>

      {/* Intro */}
      <section className="page-section text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="body-text max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Beauty unites the world, but purpose is what transforms it.
          </p>
        </motion.div>
      </section>

      {/* Featured Work */}
      <section className="page-section pt-0">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="heading-section text-center mb-12"
        >
          Featured Work
        </motion.h2>
        <PhotoGrid images={featuredImages} columns={3} />
      </section>
    </Layout>
  );
};

export default Index;
