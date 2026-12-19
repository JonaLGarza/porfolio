import type { Meta, StoryObj } from "@storybook/react-vite";
import Contact from "./Contact";

const meta: Meta<typeof Contact> = {
  component: Contact,
  tags: ["autodocs", "chromatic"],
  parameters: {
    chromatic: { disableSnapshot: false },
  },
};

export default meta;

export const Default: StoryObj<typeof Contact> = {};