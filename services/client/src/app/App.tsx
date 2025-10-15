import { RouterProvider } from "react-router-dom";
import { router } from "./routers";

import { MantineProvider, createTheme } from "@mantine/core";

import "@mantine/core/styles.css";
import "./App.css";

const theme = createTheme({
  activeClassName: "active",
});

export default function App() {
  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <RouterProvider router={router} />
    </MantineProvider>
  );
}
