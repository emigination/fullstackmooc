import { useQuery } from '@apollo/client/react';
import { NetworkStatus } from '@apollo/client';

import { GET_REPOSITORY } from '../graphql/queries';

const useRepository = (id) => {
  const variables = { id, first: 5 }
  const { data, loading, errors, fetchMore, networkStatus } = useQuery(GET_REPOSITORY, { variables, fetchPolicy: 'cache-and-network' });
  const isFetchingMore = networkStatus === NetworkStatus.fetchMore;

  const handleFetchMore = () => {
    const pageInfo = data.repository.reviews.pageInfo
    const canFetchMore = !loading && !isFetchingMore && pageInfo.hasNextPage;
    if (!canFetchMore) return;

    fetchMore({ variables: { after: pageInfo.endCursor, ...variables }  });
  };

  return { repository: data?.repository, loading, refetch: data?.refetch, errors, fetchMore: handleFetchMore };
};

export default useRepository;
