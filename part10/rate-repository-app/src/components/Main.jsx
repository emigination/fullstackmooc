import { StyleSheet, View } from 'react-native';
import { Route, Routes, Navigate } from 'react-router-native';
import RepositoryList from './RepositoryList';
import SignIn from './SignIn';
import AppBar from './AppBar';
import RepositoryView from './RepositoryView';
import NewReview from './NewReview';
import SignUp from './SignUp';
import MyReviews from './MyReviews';

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    flexShrink: 1,
  },
});

const Main = () => {
  return (
    <View style={styles.container}>
      <AppBar />
      <Routes>
        <Route path='/' element={<RepositoryList />} />
        <Route path='/sign-in' element={<SignIn />} />
        <Route path='/sign-up' element={<SignUp />} />
        <Route path='/new-review' element={<NewReview />} />
        <Route path='*' element={<Navigate to='/' replace />} />
        <Route path='/:id' element={<RepositoryView />} />
        <Route path='/my-reviews' element={<MyReviews />} />
      </Routes>
    </View>
  );
};

export default Main;
