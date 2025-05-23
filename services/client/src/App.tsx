import { useState } from "react";

import { MantineProvider, createTheme, Button } from "@mantine/core";

import "@mantine/core/styles.css";
import "./App.css";

const theme = createTheme({
  activeClassName: "active",
});

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <MantineProvider theme={theme} defaultColorScheme="light">
        <div>Hello World</div>
        <div>{count}</div>
        <Button
          variant="filled"
          color="indigo"
          size="xs"
          radius="xl"
          onClick={() => setCount((count) => count + 1)}
        >
          count
        </Button>
      </MantineProvider>
    </>
  );
}
