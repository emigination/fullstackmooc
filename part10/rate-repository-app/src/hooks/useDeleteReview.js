
import { useMutation } from "@apollo/client/react";
import { DELETE_REVIEW } from '../graphql/mutations';

const useDeleteReview = () => {
  const [mutate, result] = useMutation(DELETE_REVIEW);

  const deleteReview = async (reviewId) => {
    const { data, loading, errors } = await mutate({ variables: { deleteReviewId: reviewId } })
    if (loading) return {}

    return { data, errors }
  };

  return [deleteReview, result];
};

export default useDeleteReview;
