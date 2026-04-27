import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PhotoGrid from "@/components/PhotoGrid";
import portfolio1 from "@/assets/d-01.jpg";
import portfolio2 from "@/assets/d-02.jpg";
import portfolio3 from "@/assets/d-03.jpg";
import Portfolio4 from "@/assets/d-04.jpg";
import Portfolio5 from "@/assets/d-05.jpg";
import Portfolio6 from "@/assets/d-06.jpg";
import Portfolio7 from "@/assets/d-07.jpg";
import Portfolio8 from "@/assets/d-08.jpg";
import Portfolio9 from "@/assets/d-09.jpg";
import Portfolio10 from "@/assets/d-10.jpg";
import Portfolio11 from "@/assets/d-11.jpg";
import Portfolio12 from "@/assets/d-12.jpg";
import Portfolio13 from "@/assets/d-13.jpg";
import Portfolio14 from "@/assets/d-14.jpg";
import Portfolio15 from "@/assets/d-15.jpg";
import Portfolio16 from "@/assets/d-16.jpg";
import Portfolio17 from "@/assets/d-17.jpg";
import Portfolio18 from "@/assets/d-18.jpg";
import Portfolio19 from "@/assets/d-19.jpg";
import Portfolio20 from "@/assets/d-20.jpg";
import Portfolio21 from "@/assets/d-21.jpg";
import Portfolio22 from "@/assets/d-22.jpg";
import Portfolio23 from "@/assets/d-23.jpg";
import Portfolio24 from "@/assets/d-24.jpg";
import Portfolio25 from "@/assets/d-25.jpg";
import Portfolio26 from "@/assets/d-26.jpg";
import Portfolio27 from "@/assets/d-27.jpg";
import Portfolio28 from "@/assets/d-28.jpg";
import Portfolio29 from "@/assets/d-29.jpg";
import Portfolio30 from "@/assets/d-30.jpg";
import Portfolio31 from "@/assets/d-31.jpg";
import Portfolio32 from "@/assets/d-32.jpg";
import Portfolio33 from "@/assets/d-33.jpg";
import Portfolio34 from "@/assets/d-34.jpg";
import Portfolio35 from "@/assets/d-35.jpg";
import Portfolio36 from "@/assets/d-36.jpg";
import Portfolio37 from "@/assets/d-37.jpg";
import Portfolio38 from "@/assets/d-38.jpg";
import Portfolio39 from "@/assets/d-39.jpg";
import Portfolio40 from "@/assets/d-40.jpg";
import Portfolio41 from "@/assets/d-41.jpg";
import Portfolio42 from "@/assets/d-42.jpg";
import Portfolio43 from "@/assets/d-43.jpg";
import Portfolio44 from "@/assets/d-44.jpg";
import Portfolio45 from "@/assets/d-45.jpg";
import Portfolio46 from "@/assets/d-46.jpg";
import Portfolio47 from "@/assets/d-47.jpg";
import Portfolio48 from "@/assets/d-48.jpg";
import Portfolio49 from "@/assets/d-49.jpg";
import Portfolio50 from "@/assets/d-50.jpg";
import { V } from "vitest/dist/chunks/reporters.d.BFLkQcL6.js";


const Portfolio = () => {
  const portfolioImages = [
    { src:portfolio1, alt: "Editorial fashion shoot" },
    { src:portfolio2, alt: "Studio portrait" },
    { src:portfolio3, alt: "Lifestyle editorial" },
    { src:Portfolio4, alt: "Runway couture" },
    { src:Portfolio5, alt: "Beauty portrait" },
    { src:Portfolio6, alt: "Evening wear" },
    { src:Portfolio7, alt: "Gala look" },
    { src:Portfolio8, alt: "Pageant style" },
    { src:Portfolio9, alt: "Event appearance" },
    { src:Portfolio10, alt: "Event appearance" },
    { src:Portfolio11, alt: "Event appearance" },
    { src:Portfolio12, alt: "Event appearance" },
    { src:Portfolio13, alt: "Event appearance" },
    { src:Portfolio14, alt: "Event appearance" },
    { src:Portfolio15, alt: "Event appearance" },
    { src:Portfolio16, alt: "Event appearance" },
    { src:Portfolio17, alt: "Event appearance" },
    { src:Portfolio18, alt: "Event appearance" },
    { src:Portfolio19, alt: "Event appearance" },
    { src:Portfolio20, alt: "Event appearance" },
    { src:Portfolio21, alt: "Event appearance" },
    { src:Portfolio22, alt: "Event appearance" },
    { src:Portfolio23, alt: "Event appearance" },
    { src:Portfolio24, alt: "Event appearance" },
    { src:Portfolio25, alt: "Event appearance" },
    { src:Portfolio26, alt: "Event appearance" },
    { src:Portfolio27, alt: "Event appearance" },
    { src:Portfolio28, alt: "Event appearance" },
    { src:Portfolio29, alt: "Event appearance" },
    { src:Portfolio30, alt: "Event appearance" },
    { src:Portfolio31, alt: "Event appearance" },
    { src:Portfolio32, alt: "Event appearance" },
    { src:Portfolio33, alt: "Event appearance" },
    { src:Portfolio34, alt: "Event appearance" },
    { src:Portfolio35, alt: "Event appearance" },
    { src:Portfolio36, alt: "Event appearance" },
    { src:Portfolio37, alt: "Event appearance" },
    { src:Portfolio38, alt: "Event appearance" },
    { src:Portfolio39, alt: "Event appearance" },
    { src:Portfolio40, alt: "Event appearance" },
    { src:Portfolio41, alt: "Event appearance" },
    { src:Portfolio42, alt: "Event appearance" },
    { src:Portfolio43, alt: "Event appearance" },
    { src:Portfolio44, alt: "Event appearance" },
    { src:Portfolio45, alt: "Event appearance" },
    { src:Portfolio46, alt: "Event appearance" },
    { src:Portfolio47, alt: "Event appearance" },
    { src:Portfolio48, alt: "Event appearance" },
    { src:Portfolio49, alt: "Event appearance" },
    { src:Portfolio50, alt: "Event appearance" },
  ];

  return (
    <Layout>
      <section className="page-section text-center padding-remove">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="heading-display mb-6"
        >
          Model Portfolio
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="body-text max-w-xl mx-auto mb-4"
        >
          <p>
            Sydney-based model Rebecca Shandley has worked with leading photographers, designers, and brands across Australia and internationally, shooting in Vietnam, Dubai, Thailand and the Philippines. Her versatility spans runway, editorial, commercial, and beauty. Whether embodying soft, feminine beauty or a striking editorial look, she delivers a presence that feels both aspirational and authentic.
</p>
        </motion.div>

        {/* Measurements */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-16 text-xs tracking-[0.3em] uppercase text-muted-foreground"
        >
          <span>Height: 5'9"</span>
          <span className="hidden md:inline text-border">|</span>
          <span>Bust: 34"</span>
          <span className="hidden md:inline text-border">|</span>
          <span>Waist: 25"</span>
          <span className="hidden md:inline text-border">|</span>
          <span>Hips: 35"</span>
          <span className="hidden md:inline text-border">|</span>
          <span>Dress: 6-8 AU</span>
        </motion.div> */}
      </section>

      <section className="max-w-6xl mx-auto px-6 md:px-12 pb-24">
        <PhotoGrid images={portfolioImages} columns={3} />
      </section>
    </Layout>
  );
};

export default Portfolio;
