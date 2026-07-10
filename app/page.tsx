"use client";

import { useEffect, useRef, useState } from "react";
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
// ANIMATED SECTION WRAPPER
// =====================================
interface AnimatedSectionProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function AnimatedSection({ children, delay = 0, className = "" }: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { 
    once: true, 
    amount: 0.15,
    margin: "-50px 0px"
  });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { 
          opacity: 0, 
          y: 40,
          scale: 0.98
        },
        visible: { 
          opacity: 1, 
          y: 0,
          scale: 1,
          transition: {
            duration: 0.8,
            delay: delay,
            ease: [0.25, 0.1, 0.25, 1]
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// =====================================
// PREMIUM BACKGROUND
// =====================================
function PremiumBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradiente base - claro e suave */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 30%, #f1f5f9 60%, #e2e8f0 100%)",
      }} />

      {/* Gradiente decorativo 1 - azul suave */}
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

      {/* Gradiente decorativo 2 - roxo suave */}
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

      {/* Gradiente decorativo 3 - rosa/vermelho suave */}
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

      {/* Grid sutil para dar profundidade */}
      <div className="absolute inset-0" style={{
        backgroundImage: `
          linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }} />

      {/* Partículas flutuantes - discretas e elegantes */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `rgba(56, 189, 248, ${Math.random() * 0.15 + 0.05})`,
            boxShadow: `0 0 10px rgba(56, 189, 248, ${Math.random() * 0.05})`,
          }}
          animate={{
            y: [0, -20 - Math.random() * 30, 0],
            x: [0, 10 - Math.random() * 20, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 15 + Math.random() * 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 10,
          }}
        />
      ))}
    </div>
  );
}

// =====================================
// SCROLL PROGRESS - Moderno
// =====================================
function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress((scrollTop / docHeight) * 100);
    };

    window.addEventListener("scroll", updateProgress);
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-50">
      <motion.div
        className="h-full"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, #38bdf8 0%, #8b5cf6 50%, #f43f5e 100%)",
          boxShadow: "0 0 20px rgba(56, 189, 248, 0.3)",
        }}
        initial={{ width: "0%" }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}

// =====================================
// BACK TO TOP - Moderno
// =====================================
function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 p-3.5 rounded-2xl z-40 backdrop-blur-xl border transition-all duration-300"
      style={{
        background: "rgba(255, 255, 255, 0.8)",
        borderColor: "rgba(255, 255, 255, 0.3)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)",
        backdropFilter: "blur(20px)",
      }}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0.8,
        y: isVisible ? 0 : 20,
      }}
      transition={{ duration: 0.3 }}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 12px 40px rgba(56, 189, 248, 0.2)",
        borderColor: "rgba(56, 189, 248, 0.5)",
      }}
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
  return (
    <>
      <ScrollProgress />
      <PremiumBackground />
      <BackToTop />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >

        {/* Hero com entrada suave */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Hero />
          <Diferenciais />
          <FormSection />
        </motion.div>

        <AnimatedSection delay={0.1}>
          <Sistemas />
        </AnimatedSection>

       

        <AnimatedSection delay={0.15}>
          <SobreProcesso />
        </AnimatedSection>

        <AnimatedSection delay={0.05}>
          <Estatisticas />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <ObrasRecentes />
        </AnimatedSection>

        

        <AnimatedSection delay={0.2}>
          <Depoimentos />
        </AnimatedSection>

        


        <AnimatedSection delay={0.05}>
          <MarcasParceiras />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <CtaBanner />
        </AnimatedSection>
       
      </motion.main>
    </>
  );
}