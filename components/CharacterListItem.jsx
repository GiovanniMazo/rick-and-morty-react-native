csssimport React from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';

const CharacterListItem = ({ character }) => {
  return (
    <View style={styles.characterContainer}>
      <Image source={{ uri: character.image }} style={styles.characterImage} />
      <Text style={styles.characterName}>{character.name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  characterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#222',
    padding: 10,
    borderRadius: 8,
  },
  characterImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  characterName: {
    fontSize: 18,
    color: '#fff',
  },
});

export default CharacterListItem;
