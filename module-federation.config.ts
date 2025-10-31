import { createModuleFederationConfig } from "@module-federation/enhanced/rspack";
import packageJson from "./package.json";

export default createModuleFederationConfig({
  name: "host",
  remotes: {},
  exposes: {
    "./App": "./src/App.tsx",
  },
  shared: {
    react: {
      requiredVersion: packageJson.dependencies["react"],
      eager: true,
      singleton: true,
    },
    "react-dom": {
      requiredVersion: packageJson.dependencies["react-dom"],
      eager: true,
      singleton: true,
    },
    "@emotion/react": {
      requiredVersion: packageJson.dependencies["@emotion/react"],
      eager: true,
      singleton: true,
    },
    "@emotion/styled": {
      requiredVersion: packageJson.dependencies["@emotion/styled"],
      eager: true,
      singleton: true,
    },
    "@mui/material": {
      requiredVersion: packageJson.dependencies["@mui/material"],
      eager: true,
      singleton: true,
    },
  },
});
