import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { ProjectsAndTechonologies } from "@/data/ProjectsAndTechonologies/get";
import { StacksEFerramentas } from "@/data/Stacks/get";

interface CardProjectProps {
    id: string;
    index: number;
    description: string | null;
    isActive: boolean;
    title: string;
    urlImage: string;
    urlSite: string;
    urlGithub: string;
    createdAt: Date;
}

const CardProject = async ({
    id,
    index,
    description,
    title,
    urlImage,
    urlSite,
    urlGithub,
    createdAt,
}: CardProjectProps) => {
    const [relations, stacks] = await Promise.all([
        ProjectsAndTechonologies(id),
        StacksEFerramentas(),
    ]);

    const techIds = relations.map((item) => item.techId);
    const projectStacks = stacks.filter((stack) => techIds.includes(stack.id));
    const displayIndex = String(index + 1).padStart(2, "0");
    const year = new Date(createdAt).getFullYear();

    return (
        <article className="project-card flex flex-col text-white">
            {/* Image frame with subtle corner curve matching reference */}
            <Link
                href={urlSite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir projeto ${title}`}
                className="project-image-frame relative block aspect-[16/10] w-full overflow-hidden bg-stone-900"
            >
                <Image
                    src={urlImage}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="project-image object-cover object-top"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/25"
                />
                <span className="font-secondary absolute top-4 left-5 text-[11px] tracking-[0.16em] text-white/90 uppercase drop-shadow-sm sm:top-5 sm:left-6 sm:text-xs">
                    {displayIndex} / {title}
                </span>
            </Link>

            {/* Editorial project meta & content (generously readable sizes) */}
            <div className="flex flex-1 flex-col pt-6">
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <p className="font-secondary mb-2 text-xs tracking-[0.14em] text-[#c084fc] uppercase">
                            {displayIndex} &nbsp;—&nbsp;{" "}
                            {Number.isNaN(year) ? "Projeto" : year}
                        </p>
                        <h3 className="text-2xl leading-tight font-bold tracking-[-0.025em] text-white sm:text-[1.75rem]">
                            <Link
                                href={urlSite}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition-colors hover:text-[#c084fc]"
                            >
                                {title}
                            </Link>
                        </h3>
                    </div>

                    <Link
                        href={urlSite}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir ${title}`}
                        className="project-action-circle mt-1 shrink-0"
                    >
                        <ArrowUpRight size={19} />
                    </Link>
                </div>

                {description && (
                    <p className="mt-3.5 max-w-[54ch] text-[15px] leading-[1.68] text-stone-300 sm:text-base">
                        {description}
                    </p>
                )}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                    <div className="flex flex-wrap gap-2">
                        {projectStacks.map((stack) => (
                            <span
                                key={stack.id}
                                className="rounded-full border border-white/18 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-stone-200 sm:text-[13px]"
                            >
                                {stack.name}
                            </span>
                        ))}
                    </div>

                    <Link
                        href={urlGithub}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Código de ${title} no GitHub`}
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-stone-300 transition-colors hover:text-[#c084fc] sm:text-sm"
                    >
                        <Github size={16} />
                        <span>Código</span>
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default CardProject;
