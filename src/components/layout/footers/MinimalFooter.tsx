import { Container } from "@/components/layout/Container";
import { CopyrightLine } from "@/components/layout/footers/CopyrightLine";

/** Contact: the page above already is the call to action, so only the legal line. */
export function MinimalFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="flex items-baseline justify-between gap-6 py-12">
        <p className="text-label text-ink-muted uppercase">cz.</p>
        <CopyrightLine />
      </Container>
    </footer>
  );
}
