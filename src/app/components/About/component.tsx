import { InfosAboutMe } from "@/data/personalInfos/get";
import { ArrowUpRight } from "lucide-react";
import Container from "../Container/container";

const timeline = [
    {
        id: 1,
        year: "2024",
        category: "Graduação",
        title: "Análise e Desenvolvimento de Sistemas",
        meta: "Curso Superior de Tecnologia (CST) · jan. de 2024 – jan. de 2026",
        current: false,
    },
    {
        id: 2,
        year: "2026",
        category: "Pós-graduação",
        title: "Desenvolvimento Full Stack e Cloud Computing",
        meta: "Information Technology · nov. de 2026 – nov. de 2027",
        current: true,
    },
    {
        id: 3,
        year: "2026",
        category: "Pós-graduação",
        title: "Inteligência Artificial",
        meta: "Artificial Intelligence · nov. de 2026 – nov. de 2027",
        current: true,
    },
];

const About = async () => {
    const info = await InfosAboutMe();

    return (
        <section className="about-section mx-5 rounded-[4rem]" id="sobre">
            <Container classExtra="!py-18">
                <div className="about-panel">
                    <div className="about-copy">
                        <h5 className="eyebrow mb-5 flex items-center gap-2">
                            Sobre mim
                        </h5>
                        <h1 className="text-[clamp(2rem,4.6vw,3rem)] leading-[1.02] font-bold tracking-[-0.045em] text-white">
                            Prazer em{" "}
                            <span className="font-editorial text-[1.14em] font-normal tracking-[-0.01em] text-[var(--purple)] italic">
                                conhecê-lo!
                            </span>
                        </h1>
                        <p
                            style={{ whiteSpace: "pre-line" }}
                            className="about-description"
                        >
                            {info?.aboutMe}
                        </p>
                        <a className="about-link" href="#contato">
                            Vamos conversar <ArrowUpRight size={16} />
                        </a>
                    </div>

                    <div className="about-timeline-wrapper">
                        <div className="about-divider" aria-hidden="true" />

                        <h2 className="mb-8 text-[clamp(1.75rem,3vw,2.2rem)] leading-tight font-bold tracking-[-0.03em] text-white">
                            Minha{" "}
                            <span className="font-editorial text-[1.15em] font-normal tracking-[-0.01em] text-[#c084fc] italic">
                                trajetória
                            </span>
                        </h2>

                        <ol className="about-timeline">
                            {timeline.map((item) => (
                                <li
                                    key={item.id}
                                    className={`about-timeline-item ${item.current ? "is-current" : ""}`}
                                >
                                    <span className="about-timeline-year me-3">
                                        {item.year}
                                    </span>

                                    <span
                                        className="about-timeline-marker"
                                        aria-hidden="true"
                                    >
                                        <span className="about-timeline-dot" />
                                    </span>

                                    <div className="about-timeline-content ms-3">
                                        <div className="mb-1.5 flex flex-wrap items-center gap-2">
                                            <span className="font-secondary text-[10.5px] tracking-[0.14em] text-[#c084fc] uppercase">
                                                {item.category}
                                            </span>
                                            {item.current && (
                                                <span className="about-timeline-badge font-secondary">
                                                    Em andamento
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="text-[1.05rem] leading-snug font-bold tracking-[-0.015em] text-white sm:text-[1.14rem]">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/62 sm:text-[13px]">
                                            {item.meta}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default About;
