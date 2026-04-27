import { motion } from "framer-motion";

export type GridImage = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  positionClass?: string; // e.g. "object-center" or "object-[35%_50%]"
};

interface PhotoGridProps {
  images: GridImage[];
  columns?: 2 | 3;
  featuredFirst?: boolean; // NEW
}

const PhotoGrid = ({ images, columns = 3, featuredFirst = false }: PhotoGridProps) => {
  const [first, ...rest] = images;
  const gridImages = featuredFirst ? rest : images;
  const featured = featuredFirst ? first : null;

  return (
    <div className="space-y-2 md:space-y-3">
      {featured && (
        <motion.div className="w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-black/5">
          <img
            src={featured.src}
            alt={featured.alt}
            className={` ${featured.fit === "contain" ? "object-contain" : "object-cover"} ${
              featured.positionClass ?? "object-center"
            }`}
          />
        </motion.div>
      )}

      <div className={`grid gap-2 md:gap-3 ${columns === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 md:grid-cols-3"}`}>
        {gridImages.map((image, index) => (
          <motion.div key={index} className="aspect-[3/4] overflow-hidden bg-black/5">
            <img
              src={image.src}
              alt={image.alt}
              className={`w-full h-full ${image.fit === "contain" ? "object-contain" : "object-cover"} ${
                image.positionClass ?? "object-center"
              }`}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PhotoGrid;