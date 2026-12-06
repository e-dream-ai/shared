import Bugsnag from "@bugsnag/js";
import type { Breadcrumb, Event } from "@bugsnag/js";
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

const URL_BREADCRUMB_TYPES: ReadonlySet<string> = new Set([
  "navigation",
  "request",
]);
const URL_BREADCRUMB_FIELDS: ReadonlySet<string> = new Set([
  "url",
  "from",
  "to",
]);
const HISTORY_STATE_FIELDS: ReadonlySet<string> = new Set([
  "state",
  "prevState",
]);

const withoutQuery = (url: string): string => url.split(/[?#]/, 1)[0] ?? "";

const pageLocation = () => window.location.origin + window.location.pathname;

const redactBreadcrumb = (breadcrumb: Breadcrumb) => {
  if (!URL_BREADCRUMB_TYPES.has(breadcrumb.type)) return;

  breadcrumb.metadata = Object.fromEntries(
    Object.entries(breadcrumb.metadata)
      .filter(([field]) => !HISTORY_STATE_FIELDS.has(field))
      .map(([field, value]): [string, unknown] => [
        field,
        URL_BREADCRUMB_FIELDS.has(field) && typeof value === "string"
          ? withoutQuery(value)
          : value,
      ]),
  );
};

const redactRequest = (event: Event) => {
  const { url, referer } = event.request;
  if (url) event.request.url = withoutQuery(url);
  if (referer) event.request.referer = withoutQuery(referer);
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
    onBreadcrumb: redactBreadcrumb,
    onError: (event) => {
      if (isFromBrowserExtension(event.originalError?.stack)) return false;
      redactRequest(event);
    },
  });
  BugsnagPerformance.start({
    apiKey: bugsnagApiKey,
    sendPageAttributes: { url: false, referrer: false },
    networkRequestCallback: (request) => ({
      ...request,
      url: request.url && withoutQuery(request.url),
    }),
  });

  ReactGA.initialize(gaMeasurementId, {
    gaOptions: { debug: environment === "development", titleCase: false },
    gtagOptions: {
      send_page_view: false,
      page_location: pageLocation(),
      page_referrer: withoutQuery(document.referrer),
    },
  });
  TagManager.initialize({ gtmId });

  return Bugsnag.getPlugin("react")!.createErrorBoundary(React);
};

export const identifyUser = (user: User) => {
  ReactGA.set({ userId: String(user.uuid) });
  Bugsnag.setUser(user.uuid, user.email, user.name);
};

export const trackPageview = () => {
  const location = pageLocation();

  ReactGA.set({ page_location: location });
  ReactGA.send({
    hitType: "pageview",
    page: window.location.pathname,
    location,
  });
};
