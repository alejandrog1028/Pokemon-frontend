import { Image, StyleSheet, Text, View } from "react-native";
import { Pokemon } from "../types/pokemon";

type PokemonCardProps = {
  pokemon: Pokemon;
  cardWidth: number;
};

export default function PokemonCard({ pokemon, cardWidth }: PokemonCardProps) {
  const spriteSize = Math.min(cardWidth * 0.7, 280);

  return (
    <View style={[styles.card, { width: cardWidth }]}>
      {/* Dex Number */}
      <Text style={styles.dexNumber}>#{pokemon.dexNumber}</Text>

      {/* Sprite */}
      <View style={styles.spriteContainer}>
        <Image
          source={{ uri: pokemon.image }}
          style={{ width: spriteSize, height: spriteSize }}
          resizeMode="contain"
        />
      </View>

      {/* Name */}
      <Text style={styles.name}>{pokemon.name}</Text>

      {/* Classification */}
      <Text style={styles.classification}>{pokemon.classification}</Text>

      {/* Types */}
      <View style={styles.typeRow}>
        {pokemon.types.map((type) => (
          <View
            key={type.name}
            style={[styles.typeBadge, { backgroundColor: type.color }]}
          >
            <Text style={styles.typeText}>{type.name}</Text>
          </View>
        ))}
      </View>

      {/* Stats Card */}
      <View style={styles.statsCard}>
        <View style={styles.statBlock}>
          <Text style={styles.statLabel}>Height</Text>
          <Text style={styles.statValue}>{pokemon.height.metric}</Text>
          <Text style={styles.statSub}>{pokemon.height.imperial}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statBlock}>
          <Text style={styles.statLabel}>Weight</Text>
          <Text style={styles.statValue}>{pokemon.weight.metric}</Text>
          <Text style={styles.statSub}>{pokemon.weight.imperial}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: "#FFF7E6",
  },

  dexNumber: {
    color: "#FF006E", // neon pink
    fontSize: 14,
    letterSpacing: 3,
    fontWeight: "900",
  },

  spriteContainer: {
    marginVertical: 12,
    backgroundColor: "#BDE0FE",
    padding: 20,
    borderRadius: 999,
    borderWidth: 4,
    borderColor: "#FFBE0B", // pop yellow outline
  },

  name: {
    color: "#3A0CA3", // deep pop purple
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center",
    textShadowColor: "#FFBE0B",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },

  classification: {
    color: "#FB5607", // orange pop
    fontSize: 13,
    marginTop: 4,
    marginBottom: 12,
    fontWeight: "700",
    textAlign: "center",
  },

  typeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },

  typeBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: "#000",
  },

  typeText: {
    color: "#000",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.5,
  },

  statsCard: {
    flexDirection: "row",
    backgroundColor: "#FFBE0B", // bright yellow card
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 18,
    alignItems: "center",
    width: "100%",
    justifyContent: "space-between",
    borderWidth: 3,
    borderColor: "#000",
  },

  statBlock: {
    alignItems: "center",
    flex: 1,
  },

  statLabel: {
    color: "#000",
    fontSize: 12,
    marginBottom: 4,
    fontWeight: "800",
  },

  statValue: {
    color: "#3A0CA3",
    fontSize: 16,
    fontWeight: "900",
  },

  statSub: {
    color: "#000",
    fontSize: 11,
    marginTop: 2,
    fontWeight: "700",
  },

  divider: {
    width: 2,
    height: "70%",
    backgroundColor: "#000",
    marginHorizontal: 10,
  },
});