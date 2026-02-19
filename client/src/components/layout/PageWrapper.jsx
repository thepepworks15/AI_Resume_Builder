export default function PageWrapper({ children }) {
  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-[0.07] animate-pulse-glow" />
      <div className="absolute top-[20%] right-[-10%] w-80 h-80 bg-violet-500 rounded-full mix-blend-screen filter blur-3xl opacity-[0.07] animate-pulse-glow animation-delay-2000" />
      <div className="absolute bottom-[-5%] left-[30%] w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-[0.05] animate-pulse-glow animation-delay-4000" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
