"use client";

"use client";

import { useState, useEffect } from "react";
import {
  Typography,
  Container,
  Card,
  CardContent,
  Avatar,
  Grid,
  CardActionArea,
  Pagination,
  Stack,
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";

interface PokemonResponse {
  count: number;
  next: string;
  previous: string | null;
  results: { name: string; url: string }[];
}

export default function Home() {
  const PAGE_SIZE = 20;

  const [pokemonData, setPokemonData] =
    useState<PokemonResponse | null>(null);

  const [page, setPage] = useState(1);

  useEffect(() => {
    const offset = (page - 1) * PAGE_SIZE;

    fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=${offset}`
    )
      .then((response) => response.json())
      .then((data) => {
        setPokemonData(data);
      })
      .catch((error) => {
        console.error("Error fetching Pokemon data:", error);
      });
  }, [page]);

  return (
  <>
    <AppBar position="static" sx={{ bgcolor: "#1976d2" }}>
      <Toolbar>
        <Box sx={{ fontSize: 28, mr: 1, display: "flex" }}>👾</Box>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, fontWeight: "bold" }}
        >
          Welcome to Pokemon App
        </Typography>
        <Button color="inherit" sx={{ fontWeight: "bold" }}>
          Login
        </Button>
        <Button
          color="inherit"
          startIcon={<InfoIcon />}
          sx={{ fontWeight: "bold" }}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>

    <Container maxWidth="xl">
      <Box
        sx={{
          my: 4,
          py: 5,
          borderRadius: 4,
          textAlign: "center",
          color: "#fff",
          background: "linear-gradient(90deg, #4a1ee9 0%, #b6d6db 60%, #cfd3d5 100%)",
        }}
      >
        <Box sx={{ fontSize: 48, mb: 1 }}>👾</Box>
        <Typography variant="h3" sx={{ fontWeight: "bold" }}>
          Pokemon App
        </Typography>
        <Typography variant="body1" sx={{ mt: 1, opacity: 0.9 }}>
          Pokemon ทั้งหมด {pokemonData?.count ?? "..."} ตัว
        </Typography>
      </Box>
      {pokemonData && (
        <>
          <Grid container spacing={2}>
            {pokemonData.results.map((pokemon) => {
              const pokemonId = pokemon.url.split("/")[6];

              return (
                <Grid
                  size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 2 }}
                  key={pokemon.name}
                >
                  <Card
                    sx={{
                      transition: ".3s",
                      borderRadius: 3,
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: 6,
                      },
                    }}
                  >
                    <CardActionArea href={`/pokemon/${pokemon.name}`}>
                      <CardContent
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                        }}
                      >
                        <Avatar
                          alt={pokemon.name}
                          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`}
                          sx={{
                            width: 90,
                            height: 90,
                            mb: 2,
                          }}
                        />

                        <Typography
                          sx={{
                            bgcolor: "#eeeeee",
                            px: 1,
                            borderRadius: 5,
                            mb: 1,
                          }}
                        >
                          #{pokemonId}
                        </Typography>

                        <Typography
                          variant="h6"
                          sx={{ textTransform: "capitalize" }}
                        >
                          {pokemon.name}
                        </Typography>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          <Stack
            spacing={2}
            sx={{
              mt: 5,
              mb: 5,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Pagination
              count={Math.ceil(1351 / PAGE_SIZE)}
              page={page}
              color="primary"
              size="large"
              onChange={(event, value) => setPage(value)}
                sx={{
               "& .MuiPaginationItem-root": {
                 color: "#e8e8f0",
                  },
              "& .MuiPaginationItem-root.Mui-selected": {
                 color: "#fff",
                 bgcolor: "#1976d2",},
                "& .MuiPaginationItem-ellipsis": {
                 color: "#e8e8f0",
                  },
                   }}
              />
          </Stack>
        </>
      )}
    </Container>
  </>
);
}