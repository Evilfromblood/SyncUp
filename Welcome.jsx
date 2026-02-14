import { motion } from "framer-motion";

export default function Welcome({ next }) {
  return (
    <motion.div
      className="screen"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
    >
      <h1 className="title">SyncUp</h1>
      <p className="subtitle">
        Connect through accessible conversations.
      </p>

      <div className="button" onClick={next}>
        Get Started →
      </div>
    </motion.div>
  );
}
