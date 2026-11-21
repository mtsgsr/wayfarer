import { GraphQLClient } from "graphql-request";

const endpoint = process.env.GRAPHQL_HOST;
const token = process.env.GRAPHQL_TOKEN;

const client = new GraphQLClient(endpoint || "", {
  headers: token
    ? {
        authorization: `Bearer ${token}`,
      }
    : {},
});

const originalRequest = client.request.bind(client);
client.request = ((...args: Parameters<typeof originalRequest>) => {
  if (!endpoint) {
    throw new Error(
      "Missing GRAPHQL_HOST environment variable. Add it to .env.local for local development or to your Vercel project settings."
    );
  }
  return originalRequest(...args);
}) as typeof client.request;

export default client;
