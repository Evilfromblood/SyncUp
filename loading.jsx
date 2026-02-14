import { useEffect } from "react";

export default function Loading({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => onFinish(), 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div style={{ marginTop: '30vh', textAlign: 'center' }}>
      <div className="spinner"></div>
      <h3 style={{ marginTop: '20px' }}>Matching your vibe...</h3>
    </div>
  );
}