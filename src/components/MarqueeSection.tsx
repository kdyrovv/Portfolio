import React, { useRef, useState, useEffect } from "react";

const row1Gifs = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
];

const row2Gifs = [
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

// Tripled lists to ensure flawless seamless wrapping
const row1Tripled = [...row1Gifs, ...row1Gifs, ...row1Gifs];
const row2Tripled = [...row2Gifs, ...row2Gifs, ...row2Gifs];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            // Calculate current section top position relative to scroll origin
            const sectionTop = window.scrollY + rect.top;
            const computedOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
            setScrollOffset(computedOffset);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Run initialization once
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Row 1 moves right with scroll: offset - 200
  const row1Transform = `translate3d(${scrollOffset - 300}px, 0, 0)`;
  // Row 2 moves left with scroll: -(offset - 200)
  const row2Transform = `translate3d(${-(scrollOffset - 300)}px, 0, 0)`;

  return (
    <section
      ref={sectionRef}
      id="marquee"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden w-full select-none"
      style={{ contentVisibility: "auto" }}
    >
      <div className="flex flex-col gap-3 w-full">
        {/* Row 1 */}
        <div className="overflow-hidden w-full">
          <div
            style={{
              transform: row1Transform,
              willChange: "transform",
              transition: "transform 0.1s ease-out",
            }}
            className="flex flex-row nowrap gap-3 w-max"
          >
            {row1Tripled.map((gifUrl, idx) => (
              <div
                key={`r1-${idx}`}
                className="w-[280px] h-[180px] sm:w-[350px] sm:h-[220px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 shadow-md"
              >
                <img
                  src={gifUrl}
                  alt={`Marquee item R1 ${idx}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="overflow-hidden w-full">
          <div
            style={{
              transform: row2Transform,
              willChange: "transform",
              transition: "transform 0.1s ease-out",
            }}
            className="flex flex-row nowrap gap-3 w-max"
          >
            {row2Tripled.map((gifUrl, idx) => (
              <div
                key={`r2-${idx}`}
                className="w-[280px] h-[180px] sm:w-[350px] sm:h-[220px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 shadow-md"
              >
                <img
                  src={gifUrl}
                  alt={`Marquee item R2 ${idx}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
