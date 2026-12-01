import { fontPremium } from "@/lib/fonts";

export default function ThemeScope({ children }) {
  return (
    <div
      className={`${fontPremium.variable} ${fontPremium.className} min-h-screen bg-[#F6EEDC] text-[#1E3A2B]`}
      style={{
        "--cream": "#F6EEDC",
        "--cream-light": "#FBF7EC",
        "--line": "#DED5BF",
        "--brown": "#1E3A2B",
        "--brown-soft": "#3F5448",
        "--font-display": "var(--font-sora)",
        "--font-display-weight": "500",
      }}
    >
      {children}
    </div>
  );
}
