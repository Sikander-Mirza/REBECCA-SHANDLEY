import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import aboutPhoto from "@/assets/about-image.jpg";

const About = () => {
  return (
    <Layout>
      <section className="page-section">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="aspect-[3/4] overflow-hidden"
          >
            <img
              src="https://res.cloudinary.com/dpbtmyh1r/image/upload/v1777299876/y7hqkapjsnlsihuxbd8o.jpg"
              alt="Portrait photo"
              
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h1 className="heading-display mb-8">About</h1>
            <div className="space-y-6 body-text">
              <p>
                Rebecca Shandley is a model, entrepreneur, CEO and Director of a global charity, as well as the reigning Miss Supranational Australia 2026, a beauty pageant celebrated as one of the world’s most prestigious pageants. As she prepares to proudly represent Australia on the international stage in July, she honours the role with the deepest gratitude and responsibility.
              </p>
              <p>
                As a model, she has worked with leading photographers, designers, and brands across Australia and internationally, taking her to shoot in Vietnam, United Arab Emirates, Thailand and the Philippines. Her versatility spans across runway, editorial, commercial, and beauty.</p>
              <p>
                Driven by purpose, she is the CEO and Director of TRUEU World, a global charity that she leads with a mission to educate, empower, and unite communities to create meaningful, sustainable change. Through strategic initiatives in Australia and internationally, she has developed programs that promote dignity, choice, and opportunity for those most in need. Her leadership is grounded in empathy and guided by a clear vision for impact.
              </p>
              <p>
                With a background in Business and Events Management, Rebecca began her entrepreneurial journey at 24, founding a successful events company specialising in corporate, PR, and charity events. This experience shaped her expertise in leadership, innovation, and purpose-driven communication, skills she continues to apply across every facet of her work.</p>
              <p>Rebecca represents a new generation of modern leadership, where ambition meets compassion, and influence is used with intention. Through her work in business, philanthropy, and pageantry, she continues to inspire others to lead with purpose, act with courage, and believe in the power of meaningful change.</p>

            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
