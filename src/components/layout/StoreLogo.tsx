import Image from "next/image";
import { store } from "@/data/store";

export default function StoreLogo() {
  return (
    <span className="relative block aspect-[3.1] w-46 overflow-hidden bg-white sm:w-60">
      <Image
        src="/a1-liquidation-logo.jpg"
        alt={store.name}
        width={1448}
        height={1086}
        sizes="(min-width: 640px) 240px, 184px"
        className="absolute top-1/2 left-0 h-auto w-full -translate-y-1/2"
      />
    </span>
  );
}
