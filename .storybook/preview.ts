import type { Preview } from "@storybook/nextjs-vite";
import * as React from "react";
import { Toaster } from "@/components/ui/sonner";
import "../src/app/globals.css";

const preview: Preview = {
  decorators: [
    (Story) =>
      React.createElement(
        React.Fragment,
        null,
        React.createElement(Story),
        React.createElement(Toaster, { richColors: true, position: "top-right" }),
      ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
    layout: "padded",
  },
};

export default preview;
