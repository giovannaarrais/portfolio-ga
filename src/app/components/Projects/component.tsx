import { ArrowUpRight, Github } from "lucide-react";
import { ProjectsCompleted } from "@/data/Projects/get";
import CardProject from "./components/cardProject";
import Link from "next/link";

const Projects = async () => {
    const projects = await ProjectsCompleted();
    const activeProjects = projects.filter(
        (project) => project.isActive && project.isFeatured,
    );

    return (
        <section id="projetos" className="project-stage text-white">
            {/* Top organic wave filled with #skills bg so #projetos bg flows seamlessly underneath */}
            <div
                aria-hidden="true"
                className="projects-wave-top pointer-events-none relative z-10 -mt-px w-full overflow-hidden leading-none"
            >
                <svg
                    viewBox="0 0 1440 72"
                    preserveAspectRatio="none"
                    className="block h-[42px] w-full sm:h-[58px] lg:h-[68px]"
                >
                    <path
                        d="M0,0 L1440,0 L1440,34 C1240,68 1020,24 720,44 C420,64 200,8 0,38 Z"
                        fill="currentColor"
                    />
                </svg>
            </div>

            <div className="relative z-10 px-6 py-20 sm:py-24 lg:px-10 lg:py-28">
                {/* Editorial header matching reference image 2 */}
                <div className=" mx-auto max-w-[1160px] flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-12">
                    <div className="max-w-2xl">
                        <h2 className="text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.045em] text-white">
                            Projetos que
                            <br />
                            <span className="font-editorial text-[1.12em] font-normal tracking-[-0.015em] text-[#c084fc] italic">
                                saem da tela.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-[340px] text-sm leading-[1.7] text-stone-300/85 sm:text-[15px] lg:mb-2">
                        Alguns recortes de experiências digitais, sistemas e
                        interfaces construídos com atenção ao contexto e às
                        pessoas que vão utilizá-los.
                    </p>
                </div>

                {/* Hairline divider */}
                <div
                    aria-hidden="true"
                    className="my-12 h-px w-fulllg:my-14"
                />

                {/* Responsive 2-column project showcase matching reference image 1 */}
                <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-3 lg:gap-x-12 lg:gap-y-16">
                    {activeProjects.map((project, index) => (
                        <CardProject
                            key={project.id}
                            index={index}
                            id={project.id}
                            description={project.description}
                            isActive={project.isActive}
                            title={project.title}
                            urlImage={project.image}
                            urlSite={project.urlSite}
                            urlGithub={project.urlGithub}
                            createdAt={project.createdAt}
                        />
                    ))}
                </div>

                {/* GitHub CTA */}
                <div className="mt-16 flex justify-center">
                    <Link
                        href="https://github.com/giovannaarrais"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:border-[#c084fc] hover:text-[#c084fc]"
                    >
                        Ver mais no
                        <Github size={18} />
                    </Link>
                </div>

                {/* Bottom hairline footer matching reference image 1 */}
                <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
                    <span className="font-secondary text-[11px] tracking-[0.14em] text-stone-400 uppercase sm:text-xs">
                        Feito com curiosidade. Refinado com cuidado.
                    </span>
                    <a
                        href="#contato"
                        className="font-secondary inline-flex shrink-0 items-center gap-1.5 text-[11px] tracking-[0.14em] text-stone-300 uppercase transition-colors hover:text-[#c084fc] sm:text-xs"
                    >
                        Tem um projeto em mente?
                        <ArrowUpRight size={14} className="text-[#c084fc]" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
