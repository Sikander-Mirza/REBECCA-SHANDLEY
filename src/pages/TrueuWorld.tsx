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
      <section className="page-section">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="heading-display mb-8"
          >
            TRUEU World
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="body-text space-y-6 mb-10"
          >
            <p>
              TRUEU World is a pioneering global charity redefining what giving looks like in the modern age. Led by CEO and Director Rebecca Shandley, the organisation is built on a mission to educate, empower, and unite communities to create meaningful, sustainable change on a global scale.
            </p>
            <p>
              The name TRUE U originates from the founder’s core philosophy of “change from within,” the belief that every individual holds within them their purpose, strength, and power, and that through dignity, education, and empowerment, they can discover their TRUE U.
            </p>
            <p>
              At its core, TRUEU World believes that dignity, opportunity, and access to essential needs should be a right, not a privilege. The organisation began with the opening of a 100% free TRUEU grocery store in Sydney, which now supports hundreds of individuals each month by providing food and essential items completely free of charge. With no requirements or proof of hardship needed, the initiative is designed to offer support with dignity and compassion. From this local foundation, TRUEU World has grown into a global movement, connecting communities across borders through shared purpose.
            </p>
            <p>
              Expanding its impact internationally, TRUEU World has delivered large-scale humanitarian initiatives, including the largest foreign-run charity event ever held in Khulna, Bangladesh, where over 2,000 meals were provided to those in need. The organisation continues to extend its reach through hands-on support, education initiatives, and community-led programs across multiple countries.
            </p>
            <p>
              As part of its long-term vision, TRUEU World is dedicated to establishing its own orphanage, a safe haven where children not only receive the basic necessities of shelter, food, education, care, and love, but also experience the TRUEU founder’s core philosophy of change from within. The orphanage will focus on education, life skills, mindset growth, emotional healing, personal development, and positivity, empowering each child to build confidence, resilience, and a strong belief in their own potential.
            </p>
            <p>
              TRUEU World is a global movement. Through every initiative, every meal, and every shared life story, it continues to redefine what it means to give, creating a future where communities are stronger, opportunities are greater, and individuals are empowered to discover their TRUE U.
            </p>
          </motion.div>

          {/* ✅ BUTTON ADDED HERE */}
          <motion.a
            href="https://trueu.world/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="inline-block mt-4 px-8 py-3 bg-black text-white rounded-full text-sm tracking-wide hover:bg-black/80 transition"
          >
            Visit TRUEU Website
          </motion.a>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 md:px-12 pb-24 space-y-3">
        <PhotoGrid images={charityImages} columns={2} />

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
            className="object-contain object-center"
            loading="lazy"
          />
        </motion.div>
      </section>
    </Layout>
  );
};

export default TrueuWorld;