export function AnimatedFooterWordmark() {
  return (
    <div
      className="relative mt-6 overflow-hidden pt-4 pb-2 select-none"
      aria-label="KodexCanvas"
    >
      <div className="flex items-center justify-center">
        <span className="footer-wordmark-gradient block w-full text-center text-[clamp(2.5rem,12.5vw,11.25rem)] leading-[0.95] font-extrabold tracking-[-0.045em] whitespace-nowrap">
          KodexCanvas
        </span>
      </div>
    </div>
  );
}
