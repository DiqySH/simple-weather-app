import * as React from "react";
import { ThemeProvider as ReactThemeProvider } from "next-themes";

const ThemeProvider = ({
  children,
  ...props
}: React.ComponentProps<typeof ReactThemeProvider>) => {
  return <ReactThemeProvider {...props}>{children}</ReactThemeProvider>;
};

export { ThemeProvider };
