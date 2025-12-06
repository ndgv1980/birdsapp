// src/BirdsListScreen.tsx

import React, { useEffect, useState } from "react";
import {
  Card,
  Text,
  Title,
  Loader,
  Stack,
  Button,
  Group,
  Divider,
} from "@mantine/core";

type Recording = {
  id: string;
  gen: string;
  sp: string;
  rec: string;
  loc: string;
  grp: string;
  file: string;
};

export function BirdsListScreen({ apiKey }: { apiKey: string }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [birds, setBirds] = useState<Recording[]>([]);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);

        const url = `https://xeno-canto.org/api/3/recordings?query=cnt:guatemala&key=${apiKey}`;

        const res = await fetch(url);
        if (!res.ok) {
          throw new Error("No se pudo obtener la información de la API.");
        }

        const data = await res.json();

        const onlyBirds = data.recordings.filter(
          (rec: Recording) => rec.grp?.toLowerCase() === "birds"
        );

        setBirds(onlyBirds.slice(0, 15));
      } catch (err: any) {
        setError(err.message || "Error desconocido");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [apiKey]);

  if (loading) {
    return (
      <Stack align="center" mt="xl">
        <Loader size="lg" />
        <Text>Cargando aves...</Text>
      </Stack>
    );
  }

  if (error) {
    return (
      <Stack align="center" mt="xl">
        <Text fw={700} c="red">Error: {error}</Text>
      </Stack>
    );
  }

  if (birds.length === 0) {
    return (
      <Stack align="center" mt="xl">
        <Title order={3}>No se encontraron aves.</Title>
      </Stack>
    );
  }

  return (
    <Stack gap="md" mt="md">
      <Title order={2} ta="center">Aves de Guatemala</Title>
      <Divider></Divider>

      {birds.map((bird) => (
        <Card key={bird.id} shadow="md" radius="md" p="lg" withBorder>
          <Stack>
            <Title order={4}>
              {bird.gen}
            </Title>

            <Text>
             <strong>Nombre:</strong> {bird.gen} {bird.sp}
            </Text>

            <Text>
              <strong>Ubicación:</strong> {bird.loc}
            </Text>

            <Text>
              <strong>Descubridor:</strong> {bird.rec}
            </Text>
          </Stack>
        </Card>
      ))}
    </Stack>
  );
}
