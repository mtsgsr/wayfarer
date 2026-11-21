import { gql } from "graphql-request";

export const GET_PAGES = gql`
  query getPages($first: Int) {
    pages(first: $first) {
      slug
    }
  }
`;

export const GET_PAGE_BY_SLUG = gql`
  query getPageBySlug($slug: String) {
    page(where: { slug: $slug }) {
      slug
      heading
      body {
        html
        text
      }
    }
  }
`;

export const GET_PLACES_SLUGS = gql`
  query getPlacesSlugs($first: Int) {
    places(first: $first) {
      slug
    }
  }
`;

export const GET_PLACES = gql`
  query getPlaces($first: Int) {
    places(first: $first) {
      id
      slug
      name
      location {
        latitude
        longitude
      }
      description {
        text
      }
      gallery(first: 1) {
        url
      }
    }
  }
`;

export const GET_PLACE_BY_SLUG = gql`
  query getPlaceBySlug($slug: String) {
    place(where: { slug: $slug }) {
      slug
      name
      location {
        latitude
        longitude
      }
      description {
        html
        text
      }
      gallery {
        url
        height
        width
      }
    }
  }
`;
