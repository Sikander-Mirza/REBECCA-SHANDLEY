import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PhotoGrid, { type GridImage } from "@/components/PhotoGrid";
import charity1 from "@/assets/c-01.png";
import charity2 from "@/assets/c-02.jpg";
import charity3 from "@/assets/c-03.jpg";
import charity4 from "@/assets/c-04.jpg";
import charity5 from "@/assets/c-05.jpg";
import charity6 from "@/assets/c-06.jpg";
import charity7 from "@/assets/c-07.jpg";
import charity8 from "@/assets/c-08.png";

const TrueuWorld = () => {
  const charityImages: GridImage[] = [
    { src: charity1, alt: "Community charity event" },
    { src: charity2, alt: "Volunteering" },
    { src: charity3, alt: "Fundraiser gala" },
    { src: charity4, alt: "Community outreach" },
    { src: charity5, alt: "Community outreach" },
    { src: charity6, alt: "Community outreach" },
    { src: charity7, alt: "Community outreach" },
  ];

  return (
    <Layout>
      {/* ...your text section stays the same... */}

      <section className="max-w-6xl mx-auto px-6 md:px-12 pb-24 space-y-3">
        <PhotoGrid images={charityImages} columns={2} />

        {/* Last image full-width */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="w-full overflow-hidden bg-black/5 aspect-[16/9] md:aspect-[21/9]"
        >
          <img
            src={charity8}
            alt="Community outreach"
            className=" object-contain object-center"
            loading="lazy"
          />
        </motion.div>
      </section>
    </Layout>
  );
};

export default TrueuWorld;