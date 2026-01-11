import Link from "next/link";
import Background from "./background";
import Projects from "./projects";
import Supporters from "./supporters";

export default function Home() {
  return (
    <div className="">
      <Background />
      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <h1 className="text-9xl font-bold text-center text-white underline">
          CROSSBOTS
        </h1>
        <p className="mt-8 text-5xl text-center text-white">
          COMPETITIVE ROBOTIC
        </p>
      </div>
      <div className="mt-[70vh]">
        <div className="z-20 sticky top-6 w-full flex justify-center items-center">
          <nav className="bg-neutral rounded-2xl px-4 py-1 flex justify-center items-center gap-4">
            <Link href="/" className="btn btn-ghost">
              Home
            </Link>
            <Link href="/about" className="btn btn-ghost">
              About
            </Link>
            <Link href="/services" className="btn btn-ghost">
              Services
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact
            </Link>
          </nav>
        </div>
        <div className="relative bg-base-100 z-10 mt-16 w-full flex flex-col min-h-screen items-center">
          <Supporters />
          <Projects />
          <section className="max-w-lg">
            <h2 className="text-4xl font-bold">Explore the Possibilities</h2>
            <p className="mt-4 text-lg">
              Competitive robotics is a challenge where teams design, build, and
              program robots to complete specific tasks or compete against
              others. It combines engineering, coding, and problem-solving,
              encouraging creativity, strategy, and teamwork while testing
              robots speed, precision, and efficiency in real-world challenges.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
