import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import PhotoGrid, { type GridImage } from "@/components/PhotoGrid";
import event1 from "@/assets/e-01.jpg";
import event2 from "@/assets/e-02.jpg";
import pageant1 from "@/assets/e-03.jpg";
import portfolio2 from "@/assets/e-04.jpg";
import portfolio3 from "@/assets/e-05.jpg";
import portfolio4 from "@/assets/e-06.jpg";
import portfolio5 from "@/assets/e-07.jpg";
import portfolio6 from "@/assets/e-08.jpg";
import portfolio7 from "@/assets/e-09.jpg";
import portfolio8 from "@/assets/e-10.jpg";

const MB = () => {
const eventImages: GridImage[] = [
  { src: event1, alt: "Gala event", fit: "cover", positionClass: "object-center" },
  { src: event2, alt: "Formal dinner" },
  { src: pageant1, alt: "Awards ceremony" },
  { src: portfolio2, alt: "Professional event" },
  { src: portfolio3, alt: "Professional event" },
  { src: portfolio4, alt: "Professional event" },
  { src: portfolio5, alt: "Professional event" },

  // full-width item exactly here
  {
  src: portfolio6,
  alt: "Professional event",
  fullWidth: true,
  fit: "cover",
  positionClass: "object-[50%_30%]" // adjust if heads get cropped
},

  { src: portfolio7, alt: "Professional event" },
  { src: portfolio8, alt: "Professional event" },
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
            MISS B
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="body-text space-y-6 mb-16"
          >
            <p>
              Founded in 2021 by Rebecca Shandley at the age of just 24, the events company “Miss B Sydney” was established. Known for delivering elevated, high-impact experiences, the brand specialises in corporate events, brand activations, charity galas, fundraising initiatives, and wellness events.
            </p>
            <p>
              Each event is approached with a fully tailored strategy, offering end-to-end services across concept development, planning, execution, and hosting. With a strong focus on detail, atmosphere, and guest experience, every event is designed to be memorable, seamlessly blending creativity with precision.
            </p>
            <p>
              Rebecca’s expertise extends beyond production into event hosting and curation, bringing a refined presence and an intuitive understanding of audience engagement to every occasion. Her ability to create environments that feel both exclusive and immersive has positioned her events as highly sought-after within Sydney’s social and corporate landscape.
            </p>
          <p>Among her most notable events is the media-headlining Miss B New Year’s Day celebration, which she produced for two consecutive years in 2023 and 2024. Hosted at the iconic $17 million “Crypto Castle,” home to Finder.com founder Fred Schebesta, the event brought together Sydney’s social elite. Widely recognised across media and social platforms, it became known as one of the most exclusive invitations in the city, earning a reputation as the hardest guest list to secure on New Year’s Day.
          </p>
          <p>Rebecca has also worked with international luxury brands, including hosting an exclusive Sydney event for The Craft Irish Whiskey, a London-based company. The event showcased a collection of rare and highly sought-after whiskies to a curated guest list. Among the collection was a record-breaking bottle valued at £2.8 million, featuring a one-of-a-kind Fabergé egg and an uncut gemstone, securing its place as the world’s most expensive whiskey.</p>
          <p>With a reputation built on innovation and excellence, Rebecca Shandley continues to create experiences that not only captivate audiences but leave a lasting impression.</p>

          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 md:px-12 pb-24">
        <PhotoGrid images={eventImages} columns={2} featuredFirst={true} />
      </section>
    </Layout>
  );
};

export default MB;
