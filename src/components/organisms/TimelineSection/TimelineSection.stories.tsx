import type { Meta, StoryObj } from "@storybook/react-vite";
import TimelineSection from "./TimelineSection";

const meta: Meta<typeof TimelineSection> = {
  component: TimelineSection,
  tags: ["autodocs", "chromatic"],
  parameters: {
    chromatic: { disableSnapshot: false },
  },
};

export default meta;

export const Default: StoryObj<typeof TimelineSection> = {};
