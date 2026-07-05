"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Grid,
  Box,
  LinearProgress,
} from "@mui/material";

interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  cries: {
    latest: string;
  };
  sprites: {
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    slot: number;
    type: {
      name: string;
    };
  }[];
}

export default function PokemonPage() {
  const params = useParams();

  const pokemonName = params.pokemonName as string;

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
      .then((res) => res.json())
      .then((data) => setPokemon(data))
      .catch(console.error);
  }, [pokemonName]);

  if (!pokemon) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Card>
        <CardContent>
          <Grid container spacing={4}>

            <Grid size={{ xs: 12, md: 4 }}>
              <Avatar
                src={pokemon.sprites.other["official-artwork"].front_default}
                sx={{
                  width: 250,
                  height: 250,
                  margin: "auto",
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 8 }}>

              <Typography
                variant="h3"
                sx={{ textTransform: "capitalize" }}
              >
                {pokemon.name}
              </Typography>

              <Typography color="text.secondary">
                #{pokemon.id}
              </Typography>

              <Box sx={{ my: 2 }}>
                {pokemon.types.map((type) => (
                  <Chip
                    key={type.slot}
                    label={type.type.name}
                    sx={{ mr: 1 }}
                  />
                ))}
              </Box>

              <Typography>
                Height : {pokemon.height}
              </Typography>

              <Typography>
                Weight : {pokemon.weight}
              </Typography>

              <Typography variant="h5" sx={{ mt: 3 }}>
                Stats
              </Typography>

              {pokemon.stats.map((stat) => (
                <Box key={stat.stat.name} sx={{ mb: 2 }}>
                  <Typography sx={{ textTransform: "capitalize" }}>
                    {stat.stat.name}
                  </Typography>

                  <LinearProgress
                    variant="determinate"
                    value={Math.min(stat.base_stat, 100)}
                  />

                  <Typography>{stat.base_stat}</Typography>
                </Box>
              ))}

              <Typography variant="h5" sx={{ mt: 3 }}>
                Pokemon Cry
              </Typography>

              <audio controls>
                <source src={pokemon.cries.latest} />
              </audio>

            </Grid>

          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}