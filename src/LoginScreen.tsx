import { Center, Stack, Title, TextInput, Button, Paper } from "@mantine/core";
import { useState } from "react";

export function LoginScreen({
  onCargar,
}: {
  onCargar: (data: { apiKey: string }) => void;
}) {
  const [apiKey, setApiKey] = useState("");

  const handleLoad = () => onCargar({ apiKey });

  return (
    <Center h="100vh">
      <Paper shadow="md" radius="md" p="xl" withBorder>
        <Stack gap="md" align="center" style={{ minWidth: 320 }}>
          
          <Title order={1}>Inicio</Title>
          <Title order={3}>Néstor García</Title>
          <Title order={4}>Número de Carnet: 21009734</Title>

          <TextInput
            label="API Key (xeno-canto)"
            placeholder="Ingresa tu API key"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.currentTarget.value)}
            withAsterisk
            w="100%"
          />

          <Button
            fullWidth
            disabled={!apiKey.trim()}
            onClick={handleLoad}
          >
            Cargar
          </Button>

        </Stack>
      </Paper>
    </Center>
  );
}
