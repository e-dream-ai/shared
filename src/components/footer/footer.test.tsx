import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { MainAppOriginProvider } from "@/components/main-app-link/main-app-link";
import { StyledProvider } from "@/styles/styled-provider";
import { Footer } from "./footer";

const render = (branch: string, origin?: string) =>
  renderToStaticMarkup(
    <StyledProvider>
      <MemoryRouter>
        <MainAppOriginProvider value={origin}>
          <Footer
            repo="studio"
            commit="abc1234"
            branch={branch}
            buildDate="2026-12-19T04:57:19.165Z"
          />
        </MainAppOriginProvider>
      </MemoryRouter>
    </StyledProvider>,
  );

describe("Footer", () => {
  beforeEach(() => vi.stubEnv("TZ", "UTC"));
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    ["stage", "stage"],
    ["main", "main"],
    ["feat/not-on-github", "main"],
  ])("links a build of %s to the commits of %s", (branch, linked) => {
    const html = render(branch);

    expect(html).toContain(
      `href="https://github.com/e-dream-ai/studio/commits/${linked}/"`,
    );
    expect(html).toContain(`abc1234 ${branch} 2026-12-19 04:57 UTC`);
  });

  it.each([
    ["America/New_York", "2026-12-18 23:57 EST"],
    ["Asia/Tokyo", "2026-12-19 13:57 GMT+9"],
    ["Europe/London", "2026-12-19 04:57 GMT"],
  ])("shows the build date in the time zone %s", (timeZone, expected) => {
    vi.stubEnv("TZ", timeZone);

    expect(render("main")).toContain(`abc1234 main ${expected}<`);
  });

  it("links to the main app's pages from another host", () => {
    const html = render("main", "https://alpha.infinidream.ai");

    expect(html).toContain('href="https://alpha.infinidream.ai/tos"');
    expect(html).toContain('href="https://alpha.infinidream.ai/help"');
  });
});
