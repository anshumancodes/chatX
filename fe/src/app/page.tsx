"use client"
import Chat from "@/components/Chat";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black p-6">
      <Chat roomId="1" />
    </main>
  );
}
