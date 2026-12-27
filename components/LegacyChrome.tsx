import { Footer } from "./Footer";
import { Header } from "./Header";
import { MainContainer } from "./MainContainer";

/** The dark header and footer, still used by the web apps page. */
export function LegacyChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap" />
      <div className="ambient-glow" />
      <Header />
      <MainContainer>{children}</MainContainer>
      <Footer />
    </>
  );
}
