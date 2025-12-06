
import React, { useState } from 'react';
import { MantineProvider, Container } from '@mantine/core';

import { LoginScreen } from './LoginScreen'; 
import { BirdsListScreen } from './BirdsListScreen';

import type { ApiKeyData } from './types'; 

export function App() {
  const [apiKey, setApiKey] = useState<string | null>(null);

  const handleLoading = (data: ApiKeyData) => {
    setApiKey(data.apiKey); 
    console.log("Llave de API cargada, iniciando lista.");
  };

  let content;

  if (apiKey === null) {
    content = <LoginScreen onCargar={handleLoading} />;
  } else {
    content = <BirdsListScreen apiKey={apiKey} />; 
  }

  return (
    <MantineProvider>
      {}
      <Container fluid style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {content}
      </Container>
    </MantineProvider>
  );
}