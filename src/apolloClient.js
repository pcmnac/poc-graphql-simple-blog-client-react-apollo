import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

export const GRAPHQL_URL =
  import.meta.env.VITE_GRAPHQL_URL || 'http://localhost:8080/graphql';

export function createClient(link = new HttpLink({ uri: GRAPHQL_URL })) {
  return new ApolloClient({ link, cache: new InMemoryCache() });
}
