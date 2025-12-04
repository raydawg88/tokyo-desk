export default function Loading() {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* Animated loader */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-2 border-dark-700 rounded-full" />
          <div className="absolute inset-0 border-2 border-transparent border-t-neon-cyan rounded-full animate-spin" />
        </div>

        {/* Text */}
        <p className="font-japanese text-white/30 text-sm animate-pulse">読み込み中...</p>
      </div>
    </div>
  );
}
