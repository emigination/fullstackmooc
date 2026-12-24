import { FlatList, View, StyleSheet, Pressable, Text } from 'react-native';
import { useMemo, useState } from 'react';
import { Button, Menu, PaperProvider } from 'react-native-paper';
import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem';
import { useNavigate } from 'react-router-native';

const styles = StyleSheet.create({
  separator: {
    height: 4,
  },
   listHeader: {
    margin: 2,
    padding: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

const MenuAnchor = ({ openMenu, order, setOrder }) => {
  const orderTextbyOrderName = {
    latest: 'Latest',
    highest_rated: 'Highest rated',
    lowest_rated: 'Lowest rated'
  }
  return <View style={styles.listHeader}>
    <Text>Order:</Text>
    <Button onPress={openMenu}>{orderTextbyOrderName[order]} ▼</Button>
  </View>
}

const HeaderComponent = ({order, setOrder}) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuKey, setMenuKey] = useState(0);
  const openMenu = () => {
    setMenuKey((k) => k + 1);
    setMenuOpen(true);
  };
  const closeMenu = () => setMenuOpen(false);

  return <Menu key={menuKey} visible={menuOpen} onDismiss={closeMenu} mode='flat'
          anchor={<MenuAnchor openMenu={openMenu} order={order} setOrder={setOrder} />}>
      <Menu.Item
        onPress={() => {
          setOrder('latest');
          closeMenu();
        }}
        title="Latest"
      />
      <Menu.Item
        onPress={() => {
          setOrder('highest_rated');
          closeMenu();
        }}
        title="Highest rated"
      />
      <Menu.Item
        onPress={() => {
          setOrder('lowest_rated');
          closeMenu();
        }}
        title="Lowest rated"
      />
    </Menu>
}

const ItemSeparator = () => <View style={styles.separator} />;

export const RepositoryListContainer = ({repositories, order, setOrder}) => {
  const repositoryNodes = repositories?.edges ? repositories.edges.map(edge => edge.node) : [];
  const navigate = useNavigate()
  const onPress = (id) => navigate(`/${id}`)
  const header = useMemo(() => <HeaderComponent order={order} setOrder={setOrder}/>, [order, setOrder])

  return (
    <FlatList
      ListHeaderComponent={header}
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      renderItem ={({ item }) => {
        return (
          <Pressable onPress={() => onPress(item.id)}>
            <RepositoryItem repository={item} />
          </Pressable>
        )
      }}
    />
  );
};

const RepositoryList = () => {
  const [order, setOrder] = useState('latest')
  const { repositories } = useRepositories(order);

  return <PaperProvider>
    <RepositoryListContainer repositories={repositories} order={order} setOrder={setOrder}/>
  </PaperProvider>
};

export default RepositoryList;
