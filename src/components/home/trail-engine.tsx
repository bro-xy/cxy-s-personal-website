import Script from "next/script";

export function TrailEngine() {
  return <Script src="/trail/journey.js" strategy="afterInteractive" />;
}
