import { projects } from "./data/projects";
import ProjectCard from "./components/ProjectCard";

export default function Home() {
  return (
    <main className="bg-black">

      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="h-screen w-full snap-start flex flex-col justify-center items-center text-center px-4 relative 
        bg-[radial-gradient(circle_at_top,_#422006_0%,_#000000_65%)]"
      >

        {/* ArcMagna - Blue Glass */}
        <div
          className="
          text-4xl md:text-6xl font-extrabold mb-6 tracking-widest uppercase
         bg-gradient-to-r from-blue-500 via-blue-400 to-cyan-400
  bg-clip-text text-transparent
  drop-shadow-[0_0_24px_rgba(59,130,246,0.9)]
        "
        >
          ArcMagna
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-8 text-white whitespace-nowrap">
          The Arc of{" "}
          <span className="
  bg-gradient-to-r from-blue-500 via-blue-400 to-cyan-400
  bg-clip-text text-transparent
  drop-shadow-[0_0_24px_rgba(59,130,246,0.9)]
">
  Innovation
</span>
        </h1>

        <p className="text-xl md:text-2xl text-yellow-100/50 font-light">
          Connecting Tomorrow!
        </p>
        <p className="mt-4 text-lg md:text-xl text-gray-300 italic">
          Building <span className="text-blue-400 font-medium">people-first technology</span> for{" "}
          <span className="text-yellow-400 font-medium">national growth</span>.
        </p>


        <div className="mt-16 text-gray-400 animate-bounce">
          <span className="text-sm">Scroll Down</span>
          <div className="text-2xl">↓</div>
        </div>
      </section>

      {/* 2. OUR VISION */}
      <section
        id="vision"
        className="h-screen w-full snap-start flex flex-col justify-center items-center px-6 
        bg-[radial-gradient(circle_at_top,_#3b0764_0%,_#000000_65%)] 
        border-t border-purple-900/20"
      >
        <div className="max-w-5xl text-center space-y-">

  {/* Heading */}
  <h2 className="text-xl md:text-5xl font-bold text-purple-400 drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]">
    Our Vision
  </h2>

  {/* Vision Intro */}
  <p className="text-lg md:text-xl leading-relaxed text-white font-light">
    We envision a future where{" "}
    <span className="text-blue-400 font-semibold drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]">
      innovation drives national development
    </span>{" "}
    and technology becomes a powerful tool for{" "}
    <span className="text-yellow-400 font-semibold">
      uplifting people at every level of society
    </span>.
  </p>

  {/* Core Belief */}
  <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
    At{" "}
    <span className="text-blue-400 font-semibold">
      ArcMagna
    </span>, we are committed to contributing to the{" "}
    <span className="text-purple-400 font-medium">
      growth of our country
    </span>{" "}
    by empowering individuals through{" "}
    <span className="text-yellow-300">
      education, opportunity, and awareness
    </span>.  
    We believe that real progress begins when people are equipped with the
    right knowledge, skills, and mindset to improve their own lives and
    communities.
  </p>

  {/* Vision Points */}
  <div className="mt-10 space-y-6">
    <p className="text-xl text-white font-medium">
      Our vision is to build platforms and initiatives that:
    </p>

    <ul className="space-y-4 text-lg text-gray-300">
      <li className="flex justify-center">
        <span className="px-5 py-2 rounded-full bg-purple-900/30 border border-purple-700/40">
          Enable access to <span className="text-purple-300">quality education</span> and <span className="text-purple-300">skill development</span>
        </span>
      </li>

      <li className="flex justify-center">
        <span className="px-5 py-2 rounded-full bg-blue-900/30 border border-blue-700/40">
          Create pathways to <span className="text-blue-300">meaningful employment</span> and <span className="text-blue-300">entrepreneurship</span>
        </span>
      </li>

      <li className="flex justify-center">
        <span className="px-5 py-2 rounded-full bg-yellow-900/30 border border-yellow-700/40">
          Promote better <span className="text-yellow-300">living standards</span>, <span className="text-yellow-300">civic sense</span>, and <span className="text-yellow-300">social responsibility</span>
        </span>
      </li>
    </ul>
  </div>

  {/* Closing Line */}
  <p className="text-2xl md:text-3xl font-light text-white mt-12">
    By focusing on{" "}
    <span className="text-blue-400 font-semibold">
      people-first innovation
    </span>, we aim to shape a{" "}
    <span className="text-purple-400 font-semibold">
      stronger, more inclusive, and self-reliant nation
    </span>.
  </p>

</div>

      </section>

      {/* 3. FUTURE WITH US */}
      <section
        id="future"
        className="h-screen w-full snap-start flex flex-col justify-center items-center px-6 
        bg-[radial-gradient(circle_at_top,_#422006_0%,_#000000_65%)] 
        border-t border-yellow-900/10"
      >
        <div className="max-w-4xl text-center space-y-6">

  <h2 className="text-4xl md:text-5xl font-bold text-yellow-500 drop-shadow-[0_0_12px_rgba(234,179,8,0.6)]">
    Future With Us
  </h2>

  <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
    At <span className="text-blue-400 font-semibold">ArcMagna</span>, the future is shaped through{" "}
    <span className="text-yellow-400 font-medium">collaboration, purpose, and innovation</span>.
    We bring together thinkers, creators, educators, and problem-solvers who believe in building
    solutions that truly matter.
  </p>

  <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
    From empowering communities through{" "}
    <span className="text-purple-400 font-medium">XLTY</span> to creating open learning ecosystems
    with <span className="text-blue-400 font-medium">VidyaSync</span>, every initiative is driven by
    impact. Join us to be part of a journey focused on{" "}
    <span className="text-yellow-400 font-medium">
      national growth, human development, and technology with purpose
    </span>.
  </p>

</div>

      </section>

      {/* 4. OUR PROJECTS */}
      <section
        id="projects"
        className="h-screen w-full snap-start flex flex-col justify-center items-center px-4 
        bg-[radial-gradient(circle_at_top,_#3b0764_0%,_#000000_65%)] 
        border-t border-purple-900/20"
      >
        <div className="w-full flex flex-col items-center">
          <h2 className="text-4xl font-bold mb-10 text-center text-purple-400">
            Our Projects
          </h2>

          <div className="grid grid-cols-2 gap-6 w-full max-w-2xl">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT US */}
<section
  id="about"
  className="h-screen w-full snap-start flex flex-col justify-between px-6
  bg-[radial-gradient(circle_at_top,_#422006_0%,_#000000_65%)]
  border-t border-yellow-900/10"
>

  {/* Content */}
  <div className="flex flex-col justify-center items-center text-center flex-1">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold mb-8 text-yellow-500 drop-shadow-[0_0_12px_rgba(234,179,8,0.6)]">
        About ArcMagna
      </h2>

      <p className="text-gray-300 text-xl md:text-2xl leading-relaxed">
        ArcMagna was founded as an independent initiative by a college student,
        driven by a vision to learn, innovate, and build solutions with real-world
        impact. What began as an exploratory project has grown into a purpose-led
        platform focused on leveraging technology to address societal challenges.
        ArcMagna is committed to contributing to{" "}
        <span className="text-yellow-400 font-medium">
          national development by empowering people, communities, and ideas
        </span>.
      </p>
    </div>
  </div>
  </section>
{/* 6. BUILD WITH ARCMAGNA */}
<section
  id="build"
  className="min-h-screen w-full snap-start flex flex-col justify-between px-6 pt-28
  bg-[radial-gradient(circle_at_top,_#020617_0%,_#000000_70%)]
  border-t border-blue-900/20"
>

  {/* Center CTA Content */}
  <div className="flex flex-col justify-center items-center text-center flex-1">
    <div className="max-w-4xl space-y-8">
      <h2 className="text-4xl md:text-5xl font-bold text-blue-400 drop-shadow-[0_0_14px_rgba(59,130,246,0.7)]">
        Build With ArcMagna
      </h2>

      <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
        ArcMagna is always open to collaborating with individuals who believe in{" "}
        <span className="text-blue-400 font-medium">meaningful innovation</span>,{" "}
        <span className="text-yellow-400 font-medium">social impact</span>, and
        building technology that serves people and the nation.
      </p>

      <p className="text-lg text-gray-400">
        If you are a student, educator, developer, or problem-solver who wants to
        contribute, let’s build something impactful together.
      </p>
    </div>
  </div>

  {/* Footer / Contact */}
  <div className="w-full py-6 text-center border-t border-white/10">
    <p className="text-sm text-gray-400">
      Contact us:{" "}
      <a
        href="mailto:arcmagna@gmail.com"
        className="text-yellow-400 hover:underline"
      >
        arcmagnaofficial@gmail.com
      </a>
    </p>
    <p className="text-sm text-gray-500 mt-1">
      © 2026 ArcMagna Group. All rights reserved.
    </p>
  </div>

</section>


    </main>
  );
}
