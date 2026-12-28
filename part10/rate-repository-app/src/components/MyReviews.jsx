import { FlatList, Text } from 'react-native';
import { useQuery } from '@apollo/client/react';
import { GET_CURRENT_USER } from '../graphql/queries';
import Review from './Review';
import ItemSeparator from './ItemSeparator';

const MyReviews = () => {
  const { data, loading, refetch } = useQuery(GET_CURRENT_USER, { variables: { includeReviews: true }, fetchPolicy: 'cache-and-network' });
  if (loading) return <></>
  const reviews = data.me.reviews.edges.map(edge => edge.node);

  if (!reviews.length) return <Text style={{ padding: 5 }}>You haven&apos;t reviewed anything yet</Text>

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => <Review review={item} view='my_reviews' refetch={refetch}/>}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={ItemSeparator}
      ListFooterComponent={ItemSeparator}
    />
  );
};

export default MyReviews;
