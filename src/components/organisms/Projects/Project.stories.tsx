import type { Meta, StoryObj } from "@storybook/react-vite";
import Projects from "./Projects";
import { MemoryRouter } from "react-router-dom";

const meta: Meta<typeof Projects> = {
  component: Projects,
  tags: ["autodocs", "chromatic"],
  decorators: [(Story) => (<MemoryRouter><Story /></MemoryRouter>)],
  parameters: {
    chromatic: { disableSnapshot: false },
  },
};

export default meta;

export const Default: StoryObj<typeof Projects> = {};