import { motion, useScroll } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[100]"
      style={{
        scaleX: scrollYProgress,
        background: 'linear-gradient(90deg, #ec4899, #c084fc, #f472b6)',
      }}
    />
  );
};

export default ScrollProgress;
