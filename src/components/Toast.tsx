"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string;
  isVisible: boolean;
  onHide: () => void;
}

export default function Toast({ message, isVisible, onHide }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onHide, 2500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onHide]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[300] px-6 py-3 rounded-xl text-sm font-medium text-white animate-[fadeInUp_0.3s_ease-out]"
      style={{ background: "#2D2015", boxShadow: "0 8px 32px rgba(45,32,21,0.12)" }}>
      {message}
    </div>
  );
}
