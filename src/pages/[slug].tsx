import { GetStaticProps } from "next";
import { useRouter } from "next/router";

import Loading from "@/components/Loading";

import client from "@/graphql/client";
import { GetPageBySlugQuery, GetPagesQuery } from "@/graphql/generated/graphql";
import { GET_PAGES, GET_PAGE_BY_SLUG } from "@/graphql/queries";

import PageTemplate, { PageTemplateProps } from "@/templates/Pages";

export default function Page({ page }: PageTemplateProps) {
  const router = useRouter();

  if (router.isFallback) {
    return <Loading />;
  }

  return <PageTemplate page={page} />;
}

export async function getStaticPaths() {
  const { pages } = await client.request<GetPagesQuery>(GET_PAGES, {
    first: 50,
  });

  const paths = pages.map(({ slug }) => ({
    params: {
      slug,
    },
  }));

  return { paths, fallback: true };
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const { page } = await client.request<GetPageBySlugQuery>(GET_PAGE_BY_SLUG, {
    slug: `${params?.slug}`,
  });
  if (!page) return { notFound: true };

  return {
    props: {
      page,
    },
    revalidate: 60,
  };
};
