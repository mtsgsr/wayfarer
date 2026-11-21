import { GetStaticProps } from "next";
import { useRouter } from "next/router";

import Loading from "@/components/Loading";

import client from "@/graphql/client";
import {
  GetPlaceBySlugQuery,
  GetPlacesSlugsQuery,
} from "@/graphql/generated/graphql";
import { GET_PLACES_SLUGS, GET_PLACE_BY_SLUG } from "@/graphql/queries";

import PlaceTemplate, { PlaceTemplateProps } from "@/templates/Places";

export default function Place({ place }: PlaceTemplateProps) {
  const router = useRouter();

  if (router.isFallback) {
    return <Loading />;
  }

  return <PlaceTemplate place={place} />;
}

export async function getStaticPaths() {
  const { places } = await client.request<GetPlacesSlugsQuery>(
    GET_PLACES_SLUGS,
    {
      first: 50,
    }
  );

  const paths = places.map(({ slug }) => ({
    params: {
      slug,
    },
  }));

  return { paths, fallback: true };
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const { place } = await client.request<GetPlaceBySlugQuery>(
    GET_PLACE_BY_SLUG,
    {
      slug: `${params?.slug}`,
    }
  );
  if (!place) return { notFound: true };

  return {
    props: {
      place,
    },
    revalidate: 60,
  };
};
