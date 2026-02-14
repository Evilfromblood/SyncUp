import { useNavigate } from "react-router";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";

export function Match() {
  const navigate = useNavigate();

  const events = [
    { id: 1, name: "Mumbai • group" },
    { id: 2, name: "Delhi • event" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md space-y-6 text-center">
        <h2 className="text-2xl font-semibold text-white">
          Available Events
        </h2>

        {events.map((event) => (
          <Card
            key={event.id}
            className="bg-[#0f172a]/80 border border-white/10 backdrop-blur-xl p-6 rounded-2xl"
          >
            <div className="text-left text-white mb-4">
              📍 {event.name}
            </div>

            <Button
              onClick={() => navigate(`/chat/${event.id}`)}
              className="w-full rounded-full py-3 text-white font-medium bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90"
            >
              Join Chat
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
