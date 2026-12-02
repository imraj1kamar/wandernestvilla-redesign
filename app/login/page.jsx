"use client";

import { useRouter } from "next/navigation";
import { AuthContent } from "@/components/ui/LoginModal";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="bg-cream min-h-[calc(100vh-5rem)] py-6 px-4 flex items-center justify-center">
      <div className="w-full">
        <AuthContent isPage onSuccess={() => router.push("/")} />
      </div>
    </div>
  );
}