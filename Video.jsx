import { motion } from "framer-motion";

export default function Video({ back }) {
  return (
    <motion.div
      className="screen"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
    >
      <h2>Alex Chen</h2>
      <p>Sign Language Mode</p>

      <div className="video-box">
        Waiting for Alex to join...
      </div>

      <div className="button" onClick={back}>
        End Call
      </div>
    </motion.div>
  );
}
