import React, { useState, useEffect } from 'react';
import { StyleSheet, FlatList, TextInput, View, Text } from 'react-native';
import CharacterListItem from './CharacterListItem';
import LoadingIndicator from './LoadingIndicator';

const CharactersList = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filterText, setFilterText] = useState('');
  const [error, setError] = useState(null);
  const [filteredCharacters, setFilteredCharacters] = useState([]);

  const fetchCharacters = () => {
    setLoading(true);
    fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
      .then(response => response.json())
      .then(data => {
        setCharacters(data.results);
        setLoading(false);
        setError(null);
      })
      .catch(err => {
        setError(err.message || 'Unknown error');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCharacters();
  }, [page]);

  useEffect(() => {
    if (filterText) {
      const filtered = characters.filter(character =>
        character.name.toLowerCase().includes(filterText.toLowerCase())
      );
      setFilteredCharacters(filtered);
    } else {
      setFilteredCharacters(characters);
    }
  }, [filterText, characters]);

  useEffect(() => {
    if (error) {
      console.log('Fetch error:', error);
    }
  }, [error]);

  // Dummy useEffect for demo purpose
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('Page:', page);
    }, 3000);
    return () => clearTimeout(timer);
  }, [page]);

  const renderItem = ({ item }) => <CharacterListItem character={item} />;

  if (loading) {
    return <LoadingIndicator />;
  }

  return (
    <View>
      <TextInput
        style={styles.filterInput}
        placeholder="Filter characters by name"
        placeholderTextColor="#888"
        value={filterText}
        onChangeText={setFilterText}
      />
      <FlatList
        data={filteredCharacters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingBottom: 20,
  },
  filterInput: {
    height: 40,
    borderColor: '#555',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    color: '#fff',
    backgroundColor: '#222',
  },
});

export default CharactersList;
