import { useState, useEffect } from "react";
import { db, login, auth } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy
} from "firebase/firestore";
import { getStarterMessage } from "../groq";

export default function App() {
  const [screen, setScreen] = useState("onboarding");
  const [step, setStep] = useState(1);

  const [interests, setInterests] = useState([]);
  const [mood, setMood] = useState(null);
  const [connect, setConnect] = useState(null);
  const [access, setAccess] = useState(null);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    login();
  }, []);

  useEffect(() => {
    if (screen !== "chat") return;

    const q = query(
      collection(db, "messages"),
      orderBy("time")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(
        snapshot.docs.map((doc) => doc.data())
      );
    });

    return () => unsub();
  }, [screen]);

  const toggleInterest = (item) => {
    setInterests((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  const findMatch = async () => {
    const starter = await getStarterMessage(interests);

    await addDoc(collection(db, "messages"), {
      sender: "System",
      text: starter,
      time: Date.now()
    });

    setScreen("match");
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    await addDoc(collection(db, "messages"), {
      sender: "User",
      text: input,
      time: Date.now()
    });

    setInput("");
  };

  /* MATCH SCREEN */
  if (screen === "match") {
    return (
      <div className="screen">
        <h2>✨ We found a match!</h2>

        <div className="card">
          <h3>{connect} Group</h3>
          <p>Based on: {interests.join(", ")}</p>
        </div>

        <button onClick={() => setScreen("chat")}>
          Join Chat →
        </button>
      </div>
    );
  }

  /* CHAT SCREEN */
  if (screen === "chat") {
    return (
      <div className="screen">
        <h3>Group Chat</h3>

        <div className="chat-box">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={
                "msg " +
                (msg.sender === "User" ? "me" : "other")
              }
            >
              <strong>{msg.sender}: </strong>
              {msg.text}
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
          />
          <button onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    );
  }

  /* ONBOARDING (same UI logic as before) */
  return (
    <div className="screen">
      <h2>Set Your Vibe</h2>
      <p>Step {step} of 4</p>

      {step === 1 && (
        <>
          <div className="chip-container">
            {["Music","Art","Gaming","Tech"].map((i) => (
              <div
                key={i}
                className={
                  "chip " +
                  (interests.includes(i)
                    ? "selected"
                    : "")
                }
                onClick={() => toggleInterest(i)}
              >
                {i}
              </div>
            ))}
          </div>
          <button
            disabled={!interests.length}
            onClick={() => setStep(2)}
          >
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <button onClick={() => {setMood("Fun"); setStep(3);}}>
            Fun
          </button>
        </>
      )}

      {step === 3 && (
        <>
          <button
            onClick={() => {
              setConnect("Group");
              setStep(4);
            }}
          >
            Group
          </button>
        </>
      )}

      {step === 4 && (
        <>
          <button
            onClick={() => {
              setAccess("Text");
              findMatch();
            }}
          >
            Find Match
          </button>
        </>
      )}
    </div>
  );
}
