export default function Testimonials({ avatarSrc, alt = "User avatar", text, handle, className }) {
  return (
    <div
      className={`rounded-full bg-neutral-900/80 border border-white/10
        px-6 py-4 md:px-7 md:py-5
        flex items-center gap-4 shadow-sm
        text-neutral-300 ${className || ""}`}
    >
      <img
        src={avatarSrc || "/placeholder.svg"}
        alt={alt}
        width={48}
        height={48}
        className="h-12 w-12 rounded-full ring-2 ring-white/10 object-cover"
      />
      <p className="text-base md:text-lg leading-relaxed truncate max-w-xs">
        <span className="text-neutral-200">{text}</span>{" "}
        <span className="text-neutral-400">- @{handle}</span>
      </p>
    </div>
  );
}
