import Image from "next/image";

type Props = { name: "beach" | "night"; alt: string; priority?: boolean; children: React.ReactNode };

// Full-width picture with text: beside the machine on desktop, above it on phones.
export default function Scene({ name, alt, priority, children }: Props) {
  const tone = name === "beach" ? "bg-[#0b5573]" : "bg-[#1c0f06]";
  const shade = name === "beach" ? "from-[#05304e]/80 via-[#05304e]/45" : "from-[#140802]/80 via-[#140802]/45";

  return (
    <section className={`relative text-white ${tone}`}>
      <div className="hidden lg:block">
        <Image
          src={`/brand/${name}.webp`}
          alt={alt}
          width={2112}
          height={1188}
          priority={priority}
          className="max-h-[calc(100vh-5rem)] min-h-[640px] w-full object-cover object-[70%_bottom]"
        />
        <div className={`absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r to-transparent ${shade}`} />
      </div>
      <div className="px-5 py-14 sm:px-8 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[46%] lg:flex-col lg:items-start lg:justify-center lg:py-0 lg:pl-[6vw]">
        {children}
      </div>
      <Image
        src={`/brand/${name}-mobile.webp`}
        alt={alt}
        width={1098}
        height={1188}
        priority={priority}
        className="w-full lg:hidden"
      />
    </section>
  );
}
