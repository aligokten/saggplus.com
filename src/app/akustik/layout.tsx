import AnimatedBackground from "@/components/AnimatedBackground";

export default function AkustikLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col flex-1">
      <AnimatedBackground />
      {children}
    </div>
  );
}
