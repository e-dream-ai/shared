import Bugsnag from "@bugsnag/js";
import BugsnagPerformance from "@bugsnag/browser-performance";
import BugsnagPluginReact from "@bugsnag/plugin-react";
import React from "react";
import ReactGAImport from "react-ga4";
import TagManager from "react-gtm-module";
import { getSharedConfig } from "@/config/shared-config";
import type { SharedEnvironment } from "@/config/shared-config";
import type { User } from "@/types/auth.types";
import { cjsDefault } from "@/utils/cjs-default.util";

const ReactGA = cjsDefault(ReactGAImport);

const EXTENSION_SCHEMES = [
  "chrome-extension://",
  "moz-extension://",
  "safari-extension://",
  "safari-web-extension://",
  "ms-browser-extension://",
  "edge-extension://",
];

const RELEASE_STAGES: Record<SharedEnvironment, string> = {
  production: "production",
  stage: "development",
  development: "local",
};

const isFromBrowserExtension = (stack: unknown) => {
  if (typeof stack !== "string") return false;
  const lowered = stack.toLowerCase();
  return EXTENSION_SCHEMES.some((scheme) => lowered.includes(scheme));
};

type TelemetryOptions = {
  bugsnagApiKey: string;
  gaMeasurementId: string;
  gtmId: string;
  appType?: string;
};

export const startTelemetry = ({
  bugsnagApiKey,
  gaMeasurementId,
  gtmId,
  appType,
}: TelemetryOptions) => {
  const { environment, clientVersion } = getSharedConfig();

  Bugsnag.start({
    apiKey: bugsnagApiKey,
    plugins: [new BugsnagPluginReact()],
    enabledReleaseStages: ["production", "development"],
    releaseStage: RELEASE_STAGES[environment],
    appVersion: clientVersion,
    appType,
    onError: (event) => !isFromBrowserExtension(event.originalError?.stack),
  });
  BugsnagPerformance.start({ apiKey: bugsnagApiKey });

  ReactGA.initialize(gaMeasurementId, {
    gaOptions: { debug: environment === "development", titleCase: false },
  });
  TagManager.initialize({ gtmId });

  return Bugsnag.getPlugin("react")!.createErrorBoundary(React);
};

export const identifyUser = (user: User) => {
  ReactGA.set({ userId: String(user.uuid) });
  Bugsnag.setUser(user.uuid, user.email, user.name);
};

export const trackPageview = () => {
  ReactGA.send({
    hitType: "pageview",
    page: window.location.pathname + window.location.search,
  });
};
