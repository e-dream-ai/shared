import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBluesky,
  faDiscord,
  faFacebookF,
  faGithub,
  faPatreon,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { useTranslation } from "react-i18next";
import { Anchor } from "@/components/anchor/anchor";
import { ROUTES } from "@/constants/routes.constants";
import {
  FooterCol,
  FooterLink,
  FooterRow,
  SmallPrint,
  SocialLink,
  StyledFooter,
} from "./footer.styled";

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

/** In the viewer's time zone: "2026-12-18 23:57 EST". */
const formatBuildDate = (buildDate: string) => {
  const date = new Date(buildDate);
  if (Number.isNaN(date.getTime())) return buildDate;

  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZoneName: "short",
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, value]),
  );
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute} ${parts.timeZoneName}`;
};

type FooterProps = {
  /** The app's repo, whose commits the version links to. */
  repo: "frontend" | "studio";
  commit: string;
  branch: string;
  /** When the app was built, as an ISO 8601 time in UTC. */
  buildDate: string;
  /** Size of the social icons, where 1 is full size. */
  socialIconScale?: number;
};

export const Footer = ({
  repo,
  commit,
  branch,
  buildDate,
  socialIconScale = 1,
}: FooterProps) => {
  const { t } = useTranslation();
  // Local and preview builds can be on a branch that is not on GitHub.
  const linkedBranch = branch === "stage" ? "stage" : "main";

  return (
    <StyledFooter id="footer">
      <FooterRow>
        <FooterCol>
          <FooterLink to={ROUTES.TERMS_OF_SERVICE}>
            {t("components.footer.terms_of_service")}
          </FooterLink>
          <FooterLink to={ROUTES.HELP}>
            {t("components.footer.help")}
          </FooterLink>
        </FooterCol>
        <FooterCol>
          {SOCIAL_LINKS.map(({ name, href, icon }) => (
            <SocialLink
              key={name}
              $scale={socialIconScale}
              type="secondary"
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
            >
              <FontAwesomeIcon icon={icon} />
            </SocialLink>
          ))}
        </FooterCol>
        <FooterCol>
          <div>
            <SmallPrint $size="0.8rem">© e-dream, inc</SmallPrint>
            <SmallPrint $size="0.6rem">
              infinidream is a trademark of e-dream, inc.
            </SmallPrint>
            <SmallPrint $size="0.6rem">
              <Anchor
                type="secondary"
                href={`${GITHUB_URL}/${repo}/commits/${linkedBranch}/`}
                target="_blank"
                rel="noreferrer"
              >
                {commit} {branch} {formatBuildDate(buildDate)}
              </Anchor>
            </SmallPrint>
          </div>
        </FooterCol>
      </FooterRow>
    </StyledFooter>
  );
};
