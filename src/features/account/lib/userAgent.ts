// Checked in order, so the browsers that also claim "Chrome" or "Safari" in
// their user agent come before Chrome and Safari themselves.
const BROWSERS: ReadonlyArray<readonly [RegExp, string]> = [
  [/Edg(e|A|iOS)?\//, "Edge"],
  [/OPR\/|Opera/, "Opera"],
  [/SamsungBrowser\//, "Samsung Internet"],
  [/Firefox\/|FxiOS\//, "Firefox"],
  [/Chrome\/|CriOS\//, "Chrome"],
  [/Safari\//, "Safari"],
];

// iPhone and Android before macOS and Linux, which their user agents mention.
const OPERATING_SYSTEMS: ReadonlyArray<readonly [RegExp, string]> = [
  [/Windows/, "Windows"],
  [/iPhone|iPad|iPod/, "iOS"],
  [/Android/, "Android"],
  [/CrOS/, "ChromeOS"],
  [/Mac OS X|Macintosh/, "macOS"],
  [/Linux/, "Linux"],
];

function firstMatch(
  value: string,
  table: ReadonlyArray<readonly [RegExp, string]>,
): string | null {
  return table.find(([pattern]) => pattern.test(value))?.[1] ?? null;
}

// A readable name for the device behind a session, e.g. "Chrome on Windows".
export function describeUserAgent(userAgent: string | null): string {
  if (!userAgent) {
    return "Unknown device";
  }

  const browser = firstMatch(userAgent, BROWSERS);
  const os = firstMatch(userAgent, OPERATING_SYSTEMS);

  if (browser && os) {
    return `${browser} on ${os}`;
  }

  return browser ?? os ?? "Unknown device";
}
