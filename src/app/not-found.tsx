import type { Metadata } from "next";
import { Container, Button, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center bg-surface pt-32 pb-24 md:pt-44 md:pb-36">
      <Container>
        <p className="type-eyebrow flex items-center gap-3 text-subtle">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Error 404
        </p>
        <h1 className="type-display mt-8 max-w-4xl">
          This page has
          <br />
          <span className="text-subtle">moved on.</span>
        </h1>
        <p className="type-lead mt-8 max-w-lg">
          The page you&apos;re looking for doesn&apos;t exist or may have been renamed.
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <Button href="/">Back to home</Button>
          <TextLink href="/#work">See our work</TextLink>
        </div>
      </Container>
    </main>
  );
}
