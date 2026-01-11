import Image from "next/image";
import prisma from "@/lib/prisma";

export default async function Projects() {
  const numeberOfRobots = await prisma.robot.count();

  const robots = await prisma.robot.findMany({
    select: { id: true, name: true, imageUrl: true },
    take: 7,
  });

  return (
    <div className="flex flex-col items-center justify-center p-5">
      <h1 className="text-4xl font-bold mb-8">ROBOTS</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {robots.map((robot) => (
          <div
            key={robot.id}
            className="flex flex-col items-center"
          >
            <Image
              src={robot.imageUrl}
              alt={robot.name}
              width={150}
              height={150}
              className="mask mask-squircle"
            />
            <h2 className="text-xl font-semibold">{robot.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}