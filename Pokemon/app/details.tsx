import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  View,
 Text,
  Image,
  StyleSheet,
} from "react-native";

interface Pokemon {
  id: number;
  name: string;
  image: string;
  imageBack: string;
  imageShiny: string;
  artwork: string;
  height: number;
  weight: number;
  baseExperience: number;
  order: number;
  abilities: Ability[];
  stats: Stat[];
  moves: Move[];
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

interface Ability {
  ability: {
    name: string;
  };
}

interface Stat {
  base_stat: number;
  stat: {
    name: string;
  };
}

interface Move {
  move: {
    name: string;
  };
}

const colorByType: Record<string, string> = {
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
  dragon: "#6E35FC",
  dark: "#705746",
  steel: "#B7B7CE",
};

export default function Details() {
  const params = useLocalSearchParams();

  const [pokemon, setPokemon] = useState<Pokemon | null>(
    null
  );

  useEffect(() => {
    if (params.name) {
      fetchPokemonByName(params.name as string);
    }
  }, [params.name]);

  async function fetchPokemonByName(name: string) {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${name}`
      );

      const data = await response.json();

      setPokemon({
        id: data.id,
        name: data.name,
        image: data.sprites.front_default,
        imageBack: data.sprites.back_default,
        imageShiny: data.sprites.front_shiny,
        artwork:
          data.sprites.other["official-artwork"]
            .front_default,
        height: data.height,
        weight: data.weight,
        baseExperience: data.base_experience,
        order: data.order,
        abilities: data.abilities,
        stats: data.stats,
        moves: data.moves,
        types: data.types,
      });
    } catch (err) {
      console.log(err);
    }
  }

  if (!pokemon) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Loading...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      nestedScrollEnabled
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.container,
        {
          backgroundColor:
            colorByType[
              pokemon.types[0].type.name
            ] + "40",
        },
      ]}
    >
      <Text style={styles.name}>
        {pokemon.name}
      </Text>

      <View style={styles.typeContainer}>
        {pokemon.types.map((item) => (
          <View
            key={item.type.name}
            style={[
              styles.typeBadge,
              {
                backgroundColor:
                  colorByType[item.type.name] ||
                  "#999",
              },
            ]}
          >
            <Text style={styles.typeText}>
              {item.type.name}
            </Text>
          </View>
        ))}
      </View>

      <Image
        source={{ uri: pokemon.artwork }}
        style={styles.artwork}
      />

      <View style={styles.imageContainer}>
        <Image
          source={{ uri: pokemon.image }}
          style={styles.image}
        />

        <Image
          source={{ uri: pokemon.imageBack }}
          style={styles.image}
        />

        <Image
          source={{ uri: pokemon.imageShiny }}
          style={styles.image}
        />
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>
          General Info
        </Text>

        <Text style={styles.infoText}>
          Pokédex ID: #{pokemon.id}
        </Text>

        <Text style={styles.infoText}>
          Height: {pokemon.height}
        </Text>

        <Text style={styles.infoText}>
          Weight: {pokemon.weight}
        </Text>

        <Text style={styles.infoText}>
          Base Experience:{" "}
          {pokemon.baseExperience}
        </Text>

        <Text style={styles.infoText}>
          Order: {pokemon.order}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Abilities
        </Text>

        {pokemon.abilities.map((ability) => (
          <Text
            key={ability.ability.name}
            style={styles.listText}
          >
            • {ability.ability.name}
          </Text>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Stats
        </Text>

        {pokemon.stats.map((stat) => (
          <View
            key={stat.stat.name}
            style={styles.statRow}
          >
            <Text style={styles.statName}>
              {stat.stat.name}
            </Text>

            <Text style={styles.statValue}>
              {stat.base_stat}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Moves
        </Text>

        <View style={styles.movesContainer}>
          {pokemon.moves
            .slice(0, 20)
            .map((move) => (
              <View
                key={move.move.name}
                style={styles.moveBadge}
              >
                <Text style={styles.moveText}>
                  {move.move.name}
                </Text>
              </View>
            ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
    padding: 20,
    paddingBottom: 120,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    fontSize: 20,
    fontWeight: "600",
  },

  name: {
    fontSize: 38,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "capitalize",
  },

  artwork: {
    width: 250,
    height: 250,
    alignSelf: "center",
  },

  imageContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
  },

  image: {
    width: 100,
    height: 100,
  },

  typeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 10,
  },

  typeBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },

  typeText: {
    color: "white",
    fontWeight: "bold",
    textTransform: "capitalize",
    fontSize: 16,
  },

  infoCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 24,
    gap: 12,
  },

  infoText: {
    fontSize: 18,
    fontWeight: "600",
  },

  section: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 24,
    gap: 12,
  },

  sectionTitle: {
    fontSize: 26,
    fontWeight: "bold",
  },

  listText: {
    fontSize: 18,
    textTransform: "capitalize",
  },

  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },

  statName: {
    fontSize: 18,
    textTransform: "capitalize",
  },

  statValue: {
    fontSize: 18,
    fontWeight: "bold",
  },

  movesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  moveBadge: {
    backgroundColor: "#ECECEC",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
  },

  moveText: {
    textTransform: "capitalize",
    fontSize: 16,
  },
});