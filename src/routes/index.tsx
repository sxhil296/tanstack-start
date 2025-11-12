import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <p className="text-2xl font-medium">TanStack Start</p>
    </div>
  );
}
