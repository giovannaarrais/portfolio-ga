import DynamicIcon from "../../DynamicIcon/component";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface SocialComponentProps {
    linkId: string;
    linkIsActive: boolean;
    linkUrl: string;
    linkIcon: string | null;
    linkPlatform: string | null;
}

const formatSocialHandle = (url: string, platform: string | null) => {
    try {
        const parsed = new URL(url);
        const path = parsed.pathname.replace(/^\/+|\/+$/g, "");
        if (!path) return parsed.hostname.replace(/^www\./, "");

        const lowerPlatform = (platform ?? "").toLowerCase();
        if (lowerPlatform.includes("linkedin")) {
            return path.startsWith("in/") ? path : `in/${path}`;
        }
        if (
            lowerPlatform.includes("github") ||
            lowerPlatform.includes("instagram") ||
            lowerPlatform.includes("twitter") ||
            lowerPlatform.includes("x")
        ) {
            const username = path.split("/")[0];
            return username.startsWith("@") ? username : `@${username}`;
        }
        return path;
    } catch {
        return url;
    }
};

const SocialComponent = ({
    linkUrl,
    linkIcon,
    linkPlatform,
    linkIsActive,
}: SocialComponentProps) => {
    if (!linkIsActive) return null;

    const handle = formatSocialHandle(linkUrl, linkPlatform);

    return (
        <Link
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-row flex items-center justify-between gap-4 py-4"
        >
            <div className="flex min-w-0 items-center gap-3.5">
                <span className="contact-social-icon shrink-0 text-[var(--contact-ink)] transition-colors">
                    <DynamicIcon iconName={linkIcon} size={18} />
                </span>
                <span className="truncate text-[14px] font-semibold text-[var(--contact-ink)]">
                    {linkPlatform}
                </span>
            </div>

            <div className="flex shrink-0 items-center gap-3">
                <span className="font-secondary hidden text-[11px] tracking-[0.02em] text-[var(--contact-muted-soft)] sm:inline">
                    {handle}
                </span>
                <ArrowUpRight
                    size={15}
                    className="contact-social-arrow text-[var(--contact-muted-soft)] transition-all"
                />
            </div>
        </Link>
    );
};

export default SocialComponent;
