import AutoScroll from "@/components/auto-scroll";
import Image from "next/image";

const supporters = [
  "/supporters/github.png",
  "/supporters/monster.webp",
  "/supporters/parana.png",
  "/supporters/undefined.png",
  "/supporters/utfpr.png",
];

export default function Supporters() {
  return (
    <div className="w-full flex flex-col items-center justify-center p-5">
      <h1 className="text-4xl font-bold mb-8">SUPPORTERS</h1>
      <AutoScroll images={supporters.map((image, index) => ({ id: index, image }))} />
    </div>
  );
}
