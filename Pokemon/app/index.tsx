import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
} from "react-native";

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  imageShiny: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

const colorByType = {
  grass: "#7AC74C",
  fire: "#EE8130",
  water: "#6390F0",
  bug: "#A6B91A",
  normal: "#A8A77A",
  flying: "#A98FF3",
  poison: "#A040A0",
  electric: "#F7D04D",
  ground: "#E2BF65",
  fairy: "#D685AD",
  fighting: "#C02020",
  psychic: "#F95587",
  rock: "#B6A136",
  ghost: "#735797",
  ice: "#93D5EA",
  dragon: "#6E3524",
  dark: "#705746",
  steel: "#B7B7CE",
};

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  useEffect(() => {
    //fetch pokemon
    fetchPokemon();
  }, []);

  async function fetchPokemon() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=20",
      );

      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            imageShiny: details.sprites.front_shiny,
            types: details.types,
          };
        }),
      );

      setPokemons(detailedPokemons);
    } catch (error) {
      console.error("Error fetching pokemon:", error);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ gap: 16, padding: 16 }}>
      {pokemons.map((pokemon) => {
        return (
          <Link
            key={pokemon.name}
            href={{ pathname: `/details`, params: { name: pokemon.name } }}
            style={{
              //@ts-ignore
              backgroundColor: colorByType[pokemon.types[0].type.name] + 60,
              borderRadius: 20,
              padding: 20,
            }}
            asChild
          >
            <Pressable>
            <View>
              <Text style={styles.name}>{pokemon.name}</Text>
              <Text style={styles.type}>{pokemon.types[0].type.name}</Text>
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={{ uri: pokemon.image }}
                  style={{ width: 100, height: 100 }}
                />
                <Image
                  source={{ uri: pokemon.imageBack }}
                  style={{ width: 100, height: 100 }}
                />
                <Image
                  source={{ uri: pokemon.imageShiny }}
                  style={{ width: 100, height: 100 }}
                />
              </View>
            </View>
            </Pressable>
          </Link>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  type: {
    fontSize: 20,
    fontWeight: "bold",
    color: "gray",
    textAlign: "center",
  },
});
