import type { Metadata } from "next";
import site from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: mechanical engineering education, skills, and experience.`,
};

const skillGroups = [
  { title: "Design / CAD", skills: ["SolidWorks", "Fusion 360", "Technical drawings", "GD&T"] },
  { title: "Analysis", skills: ["Statics and dynamics", "Finite element analysis", "Engineering mechanics", "Data analysis"] },
  { title: "Software", skills: ["Python", "MATLAB", "Arduino", "Git"] },
  { title: "Fabrication / Testing", skills: ["3D printing", "Manual machining", "Assembly", "Test planning"] },
];

export default function AboutPage() {
  return (
    <div className="technical-grid min-h-[75vh] border-b border-line">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">About / 01</p>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">Curious by design. Practical by nature.</h1>
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.7fr)]">
          <div className="max-w-2xl space-y-5 text-base leading-8 text-muted">
            <p>I&apos;m Nathan, a mechanical engineering student graduating in {site.graduation}. I enjoy turning open-ended problems into clear, testable mechanical systems.</p>
            <p>My interests sit at the intersection of robotics, mechanism design, and hands-on prototyping. I value careful analysis, readable documentation, and learning quickly from the first hardware test.</p>
            <p>I&apos;m looking for entry-level mechanical or robotics engineering opportunities in Los Angeles, where I can contribute to a collaborative team and keep building.</p>
          </div>
          <aside className="h-fit border border-line bg-paper p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-accent">Education</p>
            <h2 className="mt-4 text-xl font-semibold">B.S. Mechanical Engineering</h2>
            <p className="mt-2 text-sm text-muted">University name to be added</p>
            <p className="mt-4 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.11em] text-muted">Expected graduation · {site.graduation}</p>
            <h3 className="mt-7 font-mono text-[10px] uppercase tracking-[0.13em] text-accent">Relevant coursework</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {["Machine Design", "Mechatronics", "Control Systems", "Finite Element Analysis", "Manufacturing Processes", "Thermodynamics"].map((course) => <li key={course} className="border-t border-line pt-2">{course}</li>)}
            </ul>
          </aside>
        </div>

        <section className="mt-16 border-t border-line pt-8 sm:mt-20">
          <div className="mb-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-accent">Toolkit / 04 groups</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.045em]">Skills & tools</h2>
          </div>
          <div className="grid gap-0 border border-line bg-paper sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <div key={group.title} className={`p-6 sm:p-7 ${index % 2 === 1 ? "sm:border-l sm:border-line" : ""} ${index > 1 ? "border-t border-line" : ""}`}>
                <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-accent">0{index + 1}</p>
                <h3 className="mt-3 text-lg font-semibold">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => <li key={skill} className="border border-line px-2.5 py-1.5 font-mono text-[10px] text-muted">{skill}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-3xl font-mono text-[10px] leading-5 text-muted">Skills listed are editable starter content. Replace with tools and coursework that accurately reflect your experience.</p>
        </section>
      </div>
    </div>
  );
}
