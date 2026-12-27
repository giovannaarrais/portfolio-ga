import React from "react";
import { ArrowUpRight } from "lucide-react";
import { StacksEFerramentas } from "@/data/Stacks/get";
import LoopStacks from "./components/LoopStacks";
import Image from "next/image";

const LEVEL_LABELS: Record<string, string> = {
    basico: "Básico",
    medio: "Médio",
    intermediario: "Intermediário",
    avancado: "Avançado",
};

const Stacks = async () => {
    const stacks = await StacksEFerramentas();
    const activeStacks = stacks.filter((stack) => stack.isActive);

    const stacksFront = activeStacks.filter(
        (stack) => stack.category === "Front-End",
    );
    const stacksBack = activeStacks.filter(
        (stack) => stack.category === "Back-End",
    );
    const stacksLab = activeStacks.filter(
        (stack) =>
            stack.category === "Ferramentas" || stack.category === "Outros",
    );

    const cards = [
        {
            id: "frontend",
            kicker: "CORE / 01",
            title: "Front-end",
            description:
                "Interfaces responsivas, componentes e experiências consistentes.",
            items: stacksFront,
            positionClass: "lg:absolute lg:top-[30px] lg:left-0 lg:w-[275px]",
        },
        {
            id: "backend",
            kicker: "CORE / 02",
            title: "Back-end & dados",
            description:
                "Integrações, regras de negócio e persistência de dados.",
            items: stacksBack,
            positionClass: "lg:absolute lg:top-[64px] lg:right-0 lg:w-[275px]",
        },
        {
            id: "tools",
            kicker: "LAB / 03",
            title: "Ferramentas & experimentação",
            description:
                "Prototipação, automações e novas possibilidades no fluxo de desenvolvimento.",
            items: stacksLab,
            positionClass:
                "lg:absolute lg:bottom-[14px] lg:left-[56%] lg:-translate-x-[18%] lg:w-[330px]",
        },
    ].filter((card) => card.items.length > 0);

    return (
        <section id="skills" className="relative mt-10">
            {/* Top organic wave divider */}
            <div
                aria-hidden="true"
                className="skills-wave-top pointer-events-none relative -mt-px w-full overflow-hidden leading-none"
            >
                <svg
                    viewBox="0 0 1440 72"
                    preserveAspectRatio="none"
                    className="block h-[42px] w-full sm:h-[58px] lg:h-[68px]"
                >
                    <path
                        d="M0,0 L1440,0 L1440,26 C1260,64 1080,6 840,26 C600,46 420,68 180,30 C90,15 35,14 0,20 Z"
                        fill="currentColor"
                    />
                </svg>
            </div>

            <div className="mx-auto max-w-[1160px] px-6 pt-12 pb-8 sm:pt-16 lg:px-10 lg:pt-20">
                {/* Editorial header */}
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-xl">
                        <p className="font-secondary mb-4 text-[11px] tracking-[0.18em] text-[var(--skills-muted-soft)] uppercase">
                            03 &nbsp;STACK / FERRAMENTAS
                        </p>
                        <h2 className="text-[clamp(2.4rem,4.6vw,4.15rem)] leading-[1.02] font-bold tracking-[-0.045em] text-[var(--skills-ink)]">
                            Meu repertório
                            <br />
                            em{" "}
                            <span className="font-editorial text-[1.14em] font-normal tracking-[-0.01em] text-[var(--skills-accent)] italic">
                                constante expansão.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-[300px] text-[13px] leading-[1.68] text-[var(--skills-muted)] lg:mb-2">
                        Não acredito em colecionar tecnologias. Gosto de
                        escolher a ferramenta certa para cada desafio e
                        continuar aprendendo no caminho.
                    </p>
                </div>


                {/* Center orb + floating cards stage */}
                <div className="relative mx-auto mt-10 flex flex-col items-center lg:mt-2 lg:min-h-[490px] lg:max-w-[980px] lg:justify-center">
                    {/* Luminous purple sphere */}
                    <div
                        aria-hidden="true"
                        className="skills-orb-halo relative mb-10 h-[290px] w-[290px] shrink-0 sm:h-[360px] sm:w-[360px] lg:mb-0 lg:h-[460px] lg:w-[460px]"
                    >
                        <div className="skills-orb h-[205px] w-[205px] sm:h-[250px] sm:w-[250px] lg:h-[315px] lg:w-[315px]">
                            <div className="skills-orb-orbit">
                                <span
                                    className="skills-orb-dot"
                                    style={{
                                        top: "12%",
                                        left: "16%",
                                    }}
                                />
                                <span
                                    className="skills-orb-dot"
                                    style={{
                                        top: "44%",
                                        right: "-4px",
                                    }}
                                />
                                <span
                                    className="skills-orb-dot"
                                    style={{
                                        bottom: "6%",
                                        left: "44%",
                                    }}
                                />
                            </div>
                            <div className="skills-orb-orbit-inner" />

                            <div className="relative z-10 flex flex-col items-center text-center text-white select-none">
                                <span className="text-[2.2rem] leading-none font-extrabold tracking-[-0.06em] sm:text-[2.6rem] lg:text-[3rem]">
                                    <Image src="/logo-white.png" alt="" width={60} height={50} />
                                </span>
                                <span className="font-secondary mt-2 text-[8px] leading-[1.35] tracking-[0.22em] text-white/85 uppercase sm:text-[9px]">
                                    Construir 
                                    <br />
                                    Com         
                                    <br />
                                    Intenção
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Floating frosted category cards */}
                    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:contents">
                        {cards.map((card) => (
                            <article
                                key={card.id}
                                className={`skills-card z-20 rounded-2xl p-5 sm:p-6 ${card.positionClass}`}
                            >
                                <p className="font-secondary mb-2.5 text-[10px] tracking-[0.16em] text-[var(--skills-kicker)] uppercase">
                                    {card.kicker}
                                </p>
                                <h3 className="text-[1.12rem] leading-tight font-bold tracking-[-0.02em] text-[var(--skills-ink)]">
                                    {card.title}
                                </h3>
                                <p className="mt-2 text-[12.5px] leading-[1.55] text-[var(--skills-card-desc)]">
                                    {card.description}
                                </p>

                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {card.items.map((stack) => (
                                        <li key={stack.id}>
                                            <span
                                                title={
                                                    stack.level
                                                        ? `${stack.name} • ${LEVEL_LABELS[stack.level] ?? stack.level}`
                                                        : stack.name
                                                }
                                                className="skills-pill inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium"
                                            >
                                                {stack.name}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>

             
                </div>

                {/* Bottom hairline rule */}
                <div className="mt-12 flex items-center gap-4 lg:mt-6">
                    <span className="font-secondary shrink-0 text-[10px] tracking-[0.16em] text-[var(--skills-muted-soft)] uppercase">
                        O que sei hoje
                    </span>
                    <div
                        aria-hidden="true"
                        className="h-px flex-1 bg-[var(--skills-rule)]"
                    />
                    <a
                        href="#projetos"
                        className="font-secondary inline-flex shrink-0 items-center gap-1 text-[10px] tracking-[0.16em] text-[var(--skills-link)] uppercase transition-colors hover:text-[var(--skills-accent)] text-primary"
                    >
                        O que posso construir amanhã
                        <ArrowUpRight size={12} />
                    </a>
                </div>
            </div>

            {/* Passing skills slider (preserved) */}
            <div className="relative z-10 py-6 pb-8">
                <LoopStacks
                    stacks={activeStacks}
                    fadeOutColor="var(--skills-bg)"
                />
            </div>

            {/* Bottom organic wave divider */}
            <div
                aria-hidden="true"
                className="skills-wave-bottom pointer-events-none relative -mb-px w-full overflow-hidden leading-none"
            >
                <svg
                    viewBox="0 0 1440 72"
                    preserveAspectRatio="none"
                    className="block h-[42px] w-full sm:h-[58px] lg:h-[68px]"
                >
                    <path
                        d="M0,38 C200,8 420,64 720,44 C1020,24 1240,68 1440,34 L1440,72 L0,72 Z"
                        fill="currentColor"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Stacks;
