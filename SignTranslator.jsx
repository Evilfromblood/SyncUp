import React, { useEffect, useRef, useState } from "react";
import * as handpose from "@tensorflow-models/handpose";
import "@tensorflow/tfjs";
import { detectGesture } from "../gestures";
import { getAIResponse } from "../ai";
import { supabase } from "../supabase";


export default function SignTranslator() {
  const videoRef = useRef(null);
  const [gesture, setGesture] = useState("");
  const [aiResponse, setAIResponse] = useState("");

  useEffect(() => {
    let model;

    async function setupCamera() {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
    }

    async function loadModel() {
      model = await handpose.load();
      detectLoop();
    }

    async function detectLoop() {
      if (!videoRef.current || !model) {
        requestAnimationFrame(detectLoop);
        return;
      }

      const predictions = await model.estimateHands(videoRef.current);

      if (predictions.length > 0) {
        const landmarks = predictions[0].landmarks;
        const detected = detectGesture(landmarks);

       if (detected && detected !== gesture) {
  setGesture(detected);

  // Save user message
  await supabase.from("messages").insert([
    { text: detected, sender: "user" },
  ]);

  const response = await getAIResponse(detected);
  setAIResponse(response);

  // Save AI response
  await supabase.from("messages").insert([
    { text: response, sender: "ai" },
  ]);
}

      }

      requestAnimationFrame(detectLoop);
    }

    setupCamera();
    loadModel();
  }, [gesture]);

  return (
    <div style={{ textAlign: "center" }}>
      <video
        ref={videoRef}
        width="400"
        height="300"
        style={{ border: "2px solid black", borderRadius: "10px" }}
      />
      <h2>Detected Gesture: {gesture}</h2>
      <h3>AI Response: {aiResponse}</h3>
    </div>
  );
}
