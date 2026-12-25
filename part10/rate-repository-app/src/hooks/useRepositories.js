import { useQuery } from '@apollo/client/react';

import { GET_REPOSITORIES } from '../graphql/queries';

const useRepositories = (order, searchKeyword) => {
  let orderBy = 'CREATED_AT'
  let orderDirection = 'DESC'
  switch (order) {
    case 'highest_rated':
      orderBy = 'RATING_AVERAGE'
      break;
    case 'lowest_rated':
      orderBy = 'RATING_AVERAGE'
      orderDirection = 'ASC'
      break;
    default:
  }
  const { data, loading } = useQuery(
    GET_REPOSITORIES, {
      variables: { orderBy, orderDirection, searchKeyword },
      fetchPolicy: 'cache-and-network'
    }
  );

  return { repositories: data?.repositories, loading, refetch: data?.refetch };
};

export default useRepositories;
