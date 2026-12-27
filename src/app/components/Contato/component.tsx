import { InfosAboutMe } from "@/data/personalInfos/get";
import { SocialLinks } from "@/data/Social/get";
import { ArrowUpRight, MapPin } from "lucide-react";
import * as Icons from "lucide-react";
import FormContato from "./components/form";
import SocialComponent from "./components/socialLinks";
import CopyEmail from "./components/copyEmail";

export const lucideMap = {
    Github: Icons.Github,
    Instagram: Icons.Instagram,
    Linkedin: Icons.Linkedin,
    Globe: Icons.Globe,
    Mail: Icons.Mail,
};

const Contato = async () => {
    const [info, social] = await Promise.all([InfosAboutMe(), SocialLinks()]);
    const activeSocial = social.filter((link) => link.isActive);
    const emailPublic = info?.emailPublic;
    const location = info?.location || "Brasil";

    return (
        <section id="contato" className="py-20 sm:py-24 lg:py-28">
            <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
                {/* Editorial top banner (inspired by image 1) */}
                <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end sm:gap-12">
                    <div className="sm:max-w-3xl">
                        <h2 className="text-[clamp(2rem,6vw,4.4rem)] leading-[0.94] font-bold tracking-[-0.045em] text-[var(--contact-ink)]">
                            O próximo projeto
                            <br />
                            pode começar
                            <br />
                            com{" "}
                            <span className="font-editorial text-[1.12em] font-normal tracking-[-0.015em] text-[var(--contact-accent)] italic">
                                um olá.
                            </span>
                        </h2>
                    </div>

                    <div className="sm:max-w-[290px] lg:mb-3">
                        <p className="text-[13.5px] leading-[1.68] text-[var(--contact-muted)]">
                            Se você procura alguém que una pensamento técnico,
                            cuidado visual e vontade de construir, vamos
                            conversar.
                        </p>
                        <a
                            href="#contato-form"
                            className="font-secondary mt-5 inline-flex items-center gap-3 border-b border-[var(--contact-accent)] pb-1.5 text-[11px] tracking-[0.14em] text-[var(--contact-ink)] uppercase transition-colors hover:text-[var(--contact-accent)]"
                        >
                            Escreva para mim
                            <ArrowUpRight
                                size={13}
                                className="text-[var(--contact-accent)]"
                            />
                        </a>
                    </div>
                </div>

                {/* Hairline divider */}
                <div
                    aria-hidden="true"
                    className="my-14 h-px w-full bg-[var(--contact-line)] lg:my-16"
                />

                {/* Two-column body (inspired by image 2) */}
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
                    {/* Left: Email + Social links from DB + status */}
                    <div className="flex flex-col justify-between lg:col-span-6 lg:pt-2">
                        {emailPublic && (
                            <div className="border-b border-[var(--contact-line)] pb-8">
                                <p className="font-secondary text-[10.5px] tracking-[0.18em] text-[var(--contact-muted-soft)] uppercase">
                                    Email
                                </p>
                                <CopyEmail email={emailPublic} />
                            </div>
                        )}

                        {activeSocial.length > 0 && (
                            <div className="flex flex-col">
                                {activeSocial.map((link) => (
                                    <SocialComponent
                                        key={link.id}
                                        linkUrl={link.url}
                                        linkId={link.id}
                                        linkIcon={link.icon}
                                        linkPlatform={link.platform}
                                        linkIsActive={link.isActive}
                                    />
                                ))}
                            </div>
                        )}

                        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--contact-muted)]">
                            <span className="inline-flex items-center gap-1.5">
                                <MapPin
                                    size={15}
                                    className="text-[var(--contact-muted-soft)]"
                                />
                                {location}
                            </span>
                            <span className="inline-flex items-center gap-2">
                                <span
                                    aria-hidden="true"
                                    className="h-2 w-2 rounded-full bg-[var(--contact-accent)]"
                                />
                                Disponível para oportunidades
                            </span>
                        </div>
                    </div>

                    {/* Right: Elevated form card */}
                    <div className="contact-card rounded-[1.75rem] p-7 sm:p-9 lg:col-span-6">
                        <p className="max-w-md text-[14px] leading-[1.65] text-[var(--contact-muted)]">
                            Obrigada por visitar meu portfólio! Para mais
                            informações ou para discutir uma oportunidade, envie
                            uma mensagem.
                        </p>

                        <FormContato />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contato;
