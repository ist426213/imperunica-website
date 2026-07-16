"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Verifica se o utilizador já aceitou os cookies
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookieConsent", "true");
    setIsVisible(false);
  };

  const declineCookies = () => {
    // Pode optar por não guardar nada ou guardar uma rejeição
    localStorage.setItem("cookieConsent", "false");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#1a1a1a] border-t border-gray-800 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex-1 text-center md:text-left">
            <p className="text-sm text-gray-300 leading-relaxed">
              Utilizamos cookies para melhorar a sua experiência no nosso site. Ao continuar a navegar, 
              concorda com a nossa{" "}
              <Link href="/politica-de-cookies" className="text-primary hover:underline font-medium">
                Política de Cookies
              </Link>{" "}
              e{" "}
              <Link href="/politica-de-privacidade" className="text-primary hover:underline font-medium">
                Política de Privacidade
              </Link>.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={declineCookies}
              className="text-xs text-gray-400 hover:text-white transition px-3 py-1.5 rounded-full border border-gray-600 hover:border-gray-400"
            >
              Recusar
            </button>
            <button
              onClick={acceptCookies}
              className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2 rounded-full text-sm transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30"
            >
              Aceitar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}