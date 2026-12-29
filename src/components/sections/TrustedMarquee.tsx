import { Building2, Compass, HardHat, Layers, Shield, Wrench } from "lucide-react";

const PARTNER_BRANDS = [
  { name: "Hargrove", sub: "BUILDERS", Icon: Building2 },
  { name: "Meridian", sub: "CIVIL", Icon: Compass },
  { name: "ApexStruct", sub: "STEEL", Icon: Layers },
  { name: "Northbridge", sub: "GROUP", Icon: HardHat },
  { name: "ThermalMech", sub: "MEP", Icon: Wrench },
  { name: "Khorasan", sub: "INFRA", Icon: Shield },
];

export function TrustedMarquee() {
  const doubled = [...PARTNER_BRANDS, ...PARTNER_BRANDS];

  return (
    <div className="w-full bg-white">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center gap-6 border-x border-black/[0.07] px-6 py-9 sm:px-10 md:flex-row md:gap-12">
        {/* Left 2-Line Label (Exact Screenshot 4 style) */}
        <p className="shrink-0 text-center text-[13px] leading-[1.45] font-medium text-[#6B7280] md:w-[190px] md:text-left">
          Trusted by fast-growing
          <br />
          builders around the world
        </p>

        {/* Right Smoothly Running Infinite Marquee */}
        <div className="relative w-full overflow-hidden">
          {/* Left & Right Soft White Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent"
          />

          <div className="animate-marquee items-center gap-12">
            {doubled.map((brand, idx) => {
              const Icon = brand.Icon;
              return (
                <div
                  key={`${brand.name}-${idx}`}
                  className="flex shrink-0 items-center gap-2.5 text-[#525866] opacity-80 transition-opacity hover:opacity-100"
                >
                  <Icon className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                  <span className="text-[16px] font-semibold tracking-[-0.02em]">
                    {brand.name}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#8E95A5]">
                    {brand.sub}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
