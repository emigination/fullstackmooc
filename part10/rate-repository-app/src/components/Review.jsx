import { StyleSheet, View } from 'react-native';
import { useNavigate } from 'react-router-native';

import Text from './Text';
import theme from '../theme';
import { formatDate } from '../utils/dates';
import Button from './Button'
import AlertButton from './AlertButton';
import useDeleteReview from '../hooks/useDeleteReview';

const styles = StyleSheet.create({
  container: {
    borderColor: theme.colors.separator,
    borderRadius: 20,
    borderWidth: 1,
    margin: 2,
    padding: 10,
  },
  rating: {
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: theme.colors.primary,
    borderRadius: 50,
    borderWidth: 2,
    height: 50,
    width: 50,
  },
  rightColumn : {
    gap: 5,
    margin: 5,
  },
  text: {
    paddingRight: 50,
  },
});

const ActionButtons = ({ review, refetch }) => {
  const navigate = useNavigate();
  const goToRepository = () => navigate(`/${review.repository.id}`)
  const [deleteReview] = useDeleteReview();
  const onDelete =  async () => {
    try {
      const { data, errors } = await deleteReview(review.id);
      if (errors && errors.length > 0) console.log(errors.map((error) => error.message));
      if (data.deleteReview) {
        refetch()
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={{ flexDirection: 'row' }}>
      <Button title='View repository' onPress={goToRepository} />
      <AlertButton title='Delete review' onPress={onDelete} alertTitle='Delete review?' confirmText='Delete'
                  message={`Are you sure you want to delete your review of ${review.repository.fullName}?`} />
    </View>
  )
}

const Review = ({ review, view, refetch }) => {
  const titleText = view === 'repository' ? review.user.username : review.repository.fullName

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row' }}>
        <View>
          <View style={styles.rating}>
            <Text fontWeight='bold' color='primary'>{review.rating}</Text>
          </View>
        </View>
        <View style={styles.rightColumn}>
          <Text fontWeight='bold'>{titleText}</Text>
          <Text>{formatDate(review.createdAt)}</Text>
          <View style={styles.text}>
            <Text>{review.text}</Text>
          </View>
        </View>
      </View>
      {view === 'my_reviews' && <ActionButtons review={review} refetch={refetch} />}
    </View>
  )
};

export default Review;
