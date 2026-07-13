"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Diferenciais from "@/components/home/Diferenciais";
import Sistemas from "@/components/home/Sistemas";
import Estatisticas from "@/components/home/Estatisticas";
import SobreProcesso from "@/components/home/SobreProcesso";
import ObrasRecentes from "@/components/home/ObrasRecentes";
import Depoimentos from "@/components/home/Depoimentos";
import MarcasParceiras from "@/components/home/MarcasParceiras";
import CtaBanner from "@/components/home/CtaBanner";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/hero";
import FormSection from "@/components/home/FormSection";

// =====================================
// HOOK PARA DETECTAR MOBILE
// =====================================
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}

// =====================================
// ANIMATED SECTION WRAPPER - OTIMIZADO
// =====================================
interface AnimatedSectionProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function AnimatedSection({ children, delay = 0, className = "" }: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const isInView = useInView(ref, { 
    once: true, 
    amount: isMobile ? 0.1 : 0.15, // Menor threshold no mobile
    margin: isMobile ? "-20px 0px" : "-50px 0px"
  });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  // No mobile, reduzimos a animação para performance
  const variants = useMemo(() => ({
    hidden: { 
      opacity: 0, 
      y: isMobile ? 20 : 40,
      scale: 1 // Remove scale no mobile
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: isMobile ? 0.5 : 0.8,
        delay: isMobile ? Math.min(delay * 0.5, 0.2) : delay,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  }), [isMobile, delay]);

  // No mobile, usamos div normal para evitar animações pesadas
  if (isMobile) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// =====================================
// PREMIUM BACKGROUND - OTIMIZADO
// =====================================
function PremiumBackground() {
  const isMobile = useIsMobile();
  
  // Memoizar elementos para evitar re-render
  const backgroundElements = useMemo(() => {
    // No mobile, reduzimos drasticamente as animações
    if (isMobile) {
      return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0" style={{
            background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 30%, #f1f5f9 60%, #e2e8f0 100%)",
          }} />
          {/* Apenas um gradiente simples no mobile */}
          <div className="absolute -top-40 -right-40 w-[300px] h-[300px] rounded-full opacity-50"
            style={{
              background: "radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
        </div>
      );
    }

    // Versão desktop com animações
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 30%, #f1f5f9 60%, #e2e8f0 100%)",
        }} />

        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(56, 189, 248, 0.05) 40%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute -bottom-40 -left-40 w-[700px] h-[700px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, rgba(139, 92, 246, 0.04) 40%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(244, 63, 94, 0.08) 0%, rgba(244, 63, 94, 0.03) 40%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }} />

        {/* Menos partículas no desktop também para performance */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `rgba(56, 189, 248, ${Math.random() * 0.1 + 0.02})`,
            }}
            animate={{
              y: [0, -15 - Math.random() * 20, 0],
              x: [0, 5 - Math.random() * 10, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 20 + Math.random() * 20,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 10,
            }}
          />
        ))}
      </div>
    );
  }, [isMobile]);

  return backgroundElements;
}

// =====================================
// SCROLL PROGRESS - OTIMIZADO
// =====================================
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const isMobile = useIsMobile();
  const rafRef = useRef<number>();

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          setProgress((scrollTop / docHeight) * 100);
          ticking = false;
        });
        ticking = true;
      }
    };

    // No mobile, atualizamos com menos frequência
    const handler = isMobile ? 
      () => setTimeout(updateProgress, 100) : 
      updateProgress;

    window.addEventListener("scroll", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isMobile]);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-50">
      <motion.div
        className="h-full"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, #38bdf8 0%, #8b5cf6 50%, #f43f5e 100%)",
        }}
        animate={{ width: `${progress}%` }}
        transition={{ 
          duration: isMobile ? 0.3 : 0.1, // Transição mais suave no mobile
          ease: "easeOut"
        }}
      />
    </div>
  );
}

// =====================================
// BACK TO TOP - OTIMIZADO
// =====================================
function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const toggleVisibility = () => {
      // Debounce no mobile para evitar muitas atualizações
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsVisible(window.scrollY > 500);
      }, isMobile ? 100 : 0);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
      clearTimeout(timeoutId);
    };
  }, [isMobile]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible && !isMobile) return null;

  return (
    <motion.button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 p-3 rounded-2xl z-40 backdrop-blur-xl border"
      style={{
        background: "rgba(255, 255, 255, 0.8)",
        borderColor: "rgba(255, 255, 255, 0.3)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
      }}
      initial={isMobile ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      animate={isMobile ? { opacity: 1, scale: 1 } : {
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0.8,
      }}
      transition={{ duration: 0.3 }}
      whileHover={!isMobile ? { 
        scale: 1.05,
        boxShadow: "0 12px 40px rgba(56, 189, 248, 0.2)",
      } : undefined}
      whileTap={{ scale: 0.95 }}
    >
      <svg 
        className="w-5 h-5" 
        style={{ color: "#1e293b" }}
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </motion.button>
  );
}

// =====================================
// PAGE
// =====================================
export default function Home() {
  const isMobile = useIsMobile();

  return (
    <>
      <ScrollProgress />
      <PremiumBackground />
      <BackToTop />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: isMobile ? 0.3 : 0.6 }}
        className="relative"
      >
        <motion.div
          initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: isMobile ? 0.4 : 0.7, delay: isMobile ? 0.1 : 0.2 }}
        >
          <Hero />
          <Diferenciais />
          <FormSection />
        </motion.div>

        <AnimatedSection delay={isMobile ? 0.05 : 0.1}>
          <Sistemas />
        </AnimatedSection>

        <AnimatedSection delay={isMobile ? 0.1 : 0.15}>
          <SobreProcesso />
        </AnimatedSection>

        <AnimatedSection delay={isMobile ? 0.05 : 0.05}>
          <Estatisticas />
        </AnimatedSection>

        <AnimatedSection delay={isMobile ? 0.05 : 0.1}>
          <ObrasRecentes />
        </AnimatedSection>

        <AnimatedSection delay={isMobile ? 0.1 : 0.2}>
          <Depoimentos />
        </AnimatedSection>

        <AnimatedSection delay={isMobile ? 0.05 : 0.05}>
          <MarcasParceiras />
        </AnimatedSection>

        <AnimatedSection delay={isMobile ? 0.05 : 0.1}>
          <CtaBanner />
        </AnimatedSection>
      </motion.main>
    </>
  );
}