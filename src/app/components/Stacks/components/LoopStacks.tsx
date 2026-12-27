"use client";

import LogoLoop from "@/components/LogoLoop";
import { ReactNode } from "react";
import * as Icons from "react-icons/si";

const LoopStacks = ({
    stacks,
    fadeOutColor = "var(--skills-bg)",
}: {
    stacks: { icon: string | null }[];
    fadeOutColor?: string;
}) => {
    const techLogos = stacks
        .filter(
            (stack): stack is { icon: string } =>
                typeof stack.icon === "string",
        )
        .flatMap((stack) => {
            const IconComponent =
                Icons[`Si${stack.icon}` as keyof typeof Icons];

            if (!IconComponent) {
                console.warn("Ícone não encontrado", stack.icon);
                return [];
            }

            return [
                {
                    node: <IconComponent />,
                    title: stack.icon,
                    href: "#",
                },
            ];
        });
    return (
        <LogoLoop
            logos={techLogos}
            speed={35}
            direction="left"
            logoHeight={48}
            gap={50}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor={fadeOutColor}
            ariaLabel="Tecnologias utilizadas"
            className="text-[var(--skills-logo)]"
        />
    );
};

export default LoopStacks;
