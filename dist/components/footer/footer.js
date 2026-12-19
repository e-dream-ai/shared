import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBluesky, faDiscord, faFacebookF, faGithub, faPatreon, faTwitter, } from "@fortawesome/free-brands-svg-icons";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { Anchor } from "../anchor/anchor.js";
import { ROUTES } from "../../constants/routes.constants.js";
import { FooterCol, FooterLink, FooterRow, SmallPrint, StyledFooter, } from "./footer.styled.js";
const GITHUB_URL = "https://github.com/e-dream-ai";
const SOCIAL_LINKS = [
    {
        name: "Patreon",
        href: "https://www.patreon.com/c/Infinidream",
        icon: faPatreon,
    },
    { name: "X", href: "https://x.com/infinidream_ai", icon: faTwitter },
    { name: "Discord", href: "https://discord.gg/x42WkXwwWG", icon: faDiscord },
    { name: "GitHub", href: GITHUB_URL, icon: faGithub },
    {
        name: "Facebook",
        href: "https://www.facebook.com/groups/infinidreamai",
        icon: faFacebookF,
    },
    {
        name: "Bluesky",
        href: "https://bsky.app/profile/infinidream.ai",
        icon: faBluesky,
    },
];
export const Footer = ({ repo, commit, branch, buildDate }) => {
    const { t } = useTranslation();
    // Local and preview builds can be on a branch that is not on GitHub.
    const linkedBranch = branch === "stage" ? "stage" : "main";
    return (_jsx(StyledFooter, { id: "footer", children: _jsxs(FooterRow, { children: [_jsxs(FooterCol, { children: [_jsx(FooterLink, { to: ROUTES.TERMS_OF_SERVICE, children: t("components.footer.terms_of_service") }), _jsx(FooterLink, { to: ROUTES.HELP, children: t("components.footer.help") })] }), _jsx(FooterCol, { children: SOCIAL_LINKS.map(({ name, href, icon }) => (_jsx(Anchor, { type: "secondary", href: href, target: "_blank", rel: "noreferrer", "aria-label": name, children: _jsxs("span", { className: "fa-stack fa-lg", children: [_jsx(FontAwesomeIcon, { icon: faCircle, className: "fa-2x" }), _jsx(FontAwesomeIcon, { icon: icon, className: "fa-stack-1x fa-inverse reverse" })] }) }, name))) }), _jsx(FooterCol, { children: _jsxs("div", { children: [_jsx(SmallPrint, { "$size": "0.8rem", children: "\u00A9 e-dream, inc" }), _jsx(SmallPrint, { "$size": "0.6rem", children: "infinidream is a trademark of e-dream, inc." }), _jsx(SmallPrint, { "$size": "0.6rem", children: _jsxs(Anchor, { type: "secondary", href: `${GITHUB_URL}/${repo}/commits/${linkedBranch}/`, target: "_blank", rel: "noreferrer", children: [commit, " ", branch, " ", buildDate] }) })] }) })] }) }));
};
