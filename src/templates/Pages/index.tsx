import Link from "next/link";
import { NextSeo } from "next-seo";
import {
  ArrowForwardOutline,
  CodeOutline,
  CompassOutline,
  FlashOutline,
  GithubOutline,
  ImageOutline,
  LayersOutline,
} from "@styled-icons/evaicons-outline";

import PageTopBar from "@/components/PageTopBar";

import * as S from "./styles";

export type PageTemplateProps = {
  page: {
    slug?: string;
    heading: string;
    body: {
      html: string;
      text: string;
    };
  };
};

const HIGHLIGHTS = [
  {
    icon: FlashOutline,
    title: "Static pages with fallback routing",
    description:
      "Generates destination pages at build time with getStaticProps and getStaticPaths, using fallback true for new CMS entries.",
  },
  {
    icon: CodeOutline,
    title: "Typed GraphQL queries",
    description:
      "Fetches content from Hygraph with graphql-request and generates TypeScript types from the schema.",
  },
  {
    icon: LayersOutline,
    title: "Client-only Leaflet map",
    description:
      "Loads the map component on the client with next/dynamic, custom pin markers, and preview popups.",
  },
  {
    icon: ImageOutline,
    title: "Photo gallery and tests",
    description:
      "Renders destination photos in a grid with a keyboard photo viewer, tested with Jest and React Testing Library.",
  },
];

const TECH_STACK = [
  "Next.js 13",
  "React 18",
  "TypeScript",
  "Styled Components",
  "Leaflet and React-Leaflet",
  "Hygraph",
  "GraphQL Codegen",
  "Jest and Testing Library",
];

export default function PageTemplate({ page }: PageTemplateProps) {
  const isAboutPage = page.slug === "about";

  return (
    <>
      <NextSeo title={page.heading} description={page.body.text} />

      <PageTopBar badge="Wayfarer" />

      <S.Content>
        <S.Card>
          <S.Eyebrow>
            <CompassOutline size={16} aria-hidden="true" />
            <span>Travel map</span>
          </S.Eyebrow>
          <S.Heading>{page.heading}</S.Heading>
          <S.Body>
            <div dangerouslySetInnerHTML={{ __html: page.body.html }} />
          </S.Body>
        </S.Card>

        {isAboutPage && (
          <>
            <S.SectionHeader>
              <S.SectionLabel>Architecture</S.SectionLabel>
              <S.SectionTitle>How it works</S.SectionTitle>
            </S.SectionHeader>

            <S.HighlightsGrid>
              {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
                <S.HighlightCard key={title}>
                  <S.HighlightIcon aria-hidden="true">
                    <Icon size={20} />
                  </S.HighlightIcon>
                  <S.HighlightTitle>{title}</S.HighlightTitle>
                  <S.HighlightDescription>{description}</S.HighlightDescription>
                </S.HighlightCard>
              ))}
            </S.HighlightsGrid>

            <S.StackCard>
              <S.SectionHeader style={{ marginTop: 0 }}>
                <S.SectionLabel>Stack</S.SectionLabel>
                <S.SectionTitle>Packages and tools</S.SectionTitle>
              </S.SectionHeader>
              <S.StackPills>
                {TECH_STACK.map((item) => (
                  <S.StackPill key={item}>{item}</S.StackPill>
                ))}
              </S.StackPills>
            </S.StackCard>

            <S.FooterCard>
              <S.FooterCopy>
                <h2>See it in action</h2>
                <p>Open the map or read the source code on GitHub.</p>
              </S.FooterCopy>
              <S.FooterActions>
                <S.PrimaryButton>
                  <Link href="/">
                    <span>Open map</span>
                    <ArrowForwardOutline size={18} aria-hidden="true" />
                  </Link>
                </S.PrimaryButton>
                <S.SecondaryButton
                  href="https://github.com/mtsgsr/world-map"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubOutline size={18} aria-hidden="true" />
                  <span>View source on GitHub</span>
                </S.SecondaryButton>
              </S.FooterActions>
            </S.FooterCard>
          </>
        )}
      </S.Content>
    </>
  );
}
