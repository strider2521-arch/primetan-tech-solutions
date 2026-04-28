import { useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Shield, Clock, Headphones, BarChart } from "lucide-react";

function TechNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    const PARTICLE_COUNT = 80;
    const CONNECTION_DISTANCE = 150;
    const MOUSE_INFLUENCE = 100;

    let mouseX = -1000;
    let mouseY = -1000;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function initParticles() {
      if (!canvas) return;
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1,
        });
      }
    }

    function draw() {
      if (!canvas || !ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Mouse repulsion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_INFLUENCE) {
          const force = (MOUSE_INFLUENCE - dist) / MOUSE_INFLUENCE;
          p.vx += (dx / dist) * force * 0.5;
          p.vy += (dy / dist) * force * 0.5;
        }

        // Damping
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 243, 255, 0.4)";
        ctx.fill();

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx2 = p.x - p2.x;
          const dy2 = p.y - p2.y;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

          if (dist2 < CONNECTION_DISTANCE) {
            const opacity = (1 - dist2 / CONNECTION_DISTANCE) * 0.15;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 243, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    }

    function handleMouseMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }

    function handleMouseLeave() {
      mouseX = -1000;
      mouseY = -1000;
    }

    resize();
    initParticles();
    draw();

    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 min-h-[90vh] flex items-center overflow-hidden" aria-label="Hero">
      {/* Tech Network Animation Background */}
      <TechNetworkBackground />

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/60 via-dark-bg/40 to-dark-bg" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/40 via-transparent to-dark-bg/40" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-magenta/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-xs font-bold tracking-widest mb-6 uppercase" role="status" aria-label="System status">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
            </span>
            SYSTEM STATUS: OPERATIONAL — SERVING LDN • BHX • MAN
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-none mb-8">
            <span className="text-gray-500">MANAGED IT</span> + WEB <br />
            <span className="italic bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
              FOR UK BUSINESSES.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
            PRIMETAN is the symbiotic merger of an elite MSP and a high-end digital agency. 
            We handle your <strong className="text-white">IT infrastructure, cybersecurity, websites, and digital growth</strong> — 
            so you can focus on what matters: <strong className="text-white">growing your business</strong>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/services/msp"
              className="bg-neon-cyan text-black px-10 py-5 rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
              aria-label="Get a free IT audit"
            >
              GET A FREE IT AUDIT <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <a 
              href="#contact"
              className="glass-card px-10 py-5 rounded-xl font-bold text-lg hover:border-white/30 transition-all flex items-center justify-center gap-2"
              aria-label="Book a call with our team"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" /> BOOK A CALL
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 mt-12 text-xs text-gray-600 font-mono">
            <span className="flex items-center gap-2" title="99.9% Uptime SLA">
              <Shield className="w-3.5 h-3.5 text-green-500" aria-hidden="true" />
              99.9% Uptime SLA
            </span>
            <span className="flex items-center gap-2" title="15-minute critical response">
              <Clock className="w-3.5 h-3.5 text-green-500" aria-hidden="true" />
              15min Critical Response
            </span>
            <span className="flex items-center gap-2" title="UK-based engineers">
              <Headphones className="w-3.5 h-3.5 text-green-500" aria-hidden="true" />
              UK-Based Engineers
            </span>
            <span className="flex items-center gap-2" title="200+ businesses supported">
              <BarChart className="w-3.5 h-3.5 text-green-500" aria-hidden="true" />
              200+ Businesses Supported
            </span>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40" aria-hidden="true">
        <div className="w-1 h-12 bg-gradient-to-b from-neon-cyan to-transparent rounded-full mx-auto" />
      </div>
    </section>
  );
}
