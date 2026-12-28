import { useParams } from 'react-router-native';
import { FlatList } from 'react-native';
import RepositoryItem from './RepositoryItem';
import Review from './Review';
import ItemSeparator from './ItemSeparator';
import useRepository from '../hooks/useRepository';

const RepositoryView = () => {
  const { id } = useParams();
  const { repository, errors, fetchMore } = useRepository(id)
  if (!repository) return null;
  if (errors && errors.length) console.log(errors.map((error) => error.message));

  const reviews = repository.reviews.edges.map(edge => edge.node)

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => <Review review={item} view='repository'/>}
      keyExtractor={({ id }) => id}
      ListHeaderComponent={<RepositoryItem repository={repository} renderLink />}
      ItemSeparatorComponent={ItemSeparator}
      onEndReached={fetchMore}
      ListFooterComponent={ItemSeparator}
    />
  );
};

export default RepositoryView;
