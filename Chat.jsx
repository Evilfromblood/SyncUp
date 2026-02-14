import { motion } from "framer-motion";

export default function Chat({ openVideo }) {
  return (
    <motion.div
      className="screen"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
    >
      <h2>Alex Chen</h2>
      <p style={{ color: "green" }}>Online</p>

      <div className="card">
        Sign Language Support enabled.
      </div>

      <div className="chat-bubble">
        Hey! Excited to connect with you!
      </div>

      <div className="button" onClick={openVideo}>
        Start Sign Language Video
      </div>
    </motion.div>
  );
}
