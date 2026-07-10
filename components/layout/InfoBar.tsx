"use client";

import { Shield } from "lucide-react";

export default function InfoBar() {
  return (
    <div className="relative w-full" style={{
      background: "#f8f8f8",
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-1 md:py-1.5">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-[11px] md:text-xs">
            {/* Desde 2009 - Vermelho mais escuro */}
            <span className="flex items-center gap-1.5 font-bold tracking-wide" style={{ color: "#991b1b" }}>
              <Shield size={12} className="text-[#991b1b]" />
              DESDE 2009
            </span>

            <span className="text-gray-300">|</span>

            {/* Texto principal */}
            <span className="font-medium tracking-wide text-center" style={{ color: "#374151" }}>
              <span className="hidden sm:inline">ENGENHARIA EM </span>
              <span className="font-semibold" style={{ color: "#1f2937" }}>PROTEÇÃO DE COBERTURA</span>
            </span>

            <span className="text-gray-300 hidden md:inline">|</span>

            {/* Selo de qualidade - desktop */}
            <span className="hidden lg:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full" style={{
              background: "rgba(153, 27, 27, 0.06)",
              border: "1px solid rgba(153, 27, 27, 0.08)",
            }}>
              <span className="text-[10px]" style={{ color: "#991b1b" }}>✦</span>
              <span className="text-[10px] font-medium" style={{ color: "#6b7280" }}>Qualidade Certificada</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}