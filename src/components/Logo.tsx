interface LogoProps {
  size?: "sm" | "md" | "lg";
}

export default function Logo({ size = "sm" }: LogoProps) {
  const sizes = {
    sm: { text: "text-lg", sub: "text-[8px]" },
    md: { text: "text-2xl", sub: "text-[10px]" },
    lg: { text: "text-4xl", sub: "text-xs" },
  };

  const s = sizes[size];

  return (
    <div className="flex items-center gap-3" role="img" aria-label="PRIMETAN Tech Solutions logo">
      <div className="relative w-10 h-10 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan to-neon-magenta rounded-xl opacity-80" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan to-neon-magenta rounded-xl blur-sm opacity-60" aria-hidden="true" />
        <span className="relative text-black font-black text-lg" aria-hidden="true">P</span>
      </div>
      <div>
        <div className={`font-black tracking-tight leading-none ${s.text}`}>
          <span className="text-white">PRIME</span><span className="text-neon-cyan">TAN</span>
        </div>
        <div className={`text-gray-600 font-mono tracking-widest ${s.sub}`}>
          TECH SOLUTIONS
        </div>
      </div>
    </div>
  );
}
