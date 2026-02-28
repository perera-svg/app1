import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

const meta = {
  title: "Shadcn/Button/Composition",
  component: Button,
  args: {
    children: "Button",
    variant: "default",
    size: "default",
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Composition-focused stories for icon + text and asChild link rendering.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Plus />
        Add Item
      </>
    ),
  },
};

export const AsChildLink: Story = {
  args: {
    variant: "link",
  },
  render: (args) => (
    <Button {...args} asChild>
      <a href="https://ui.shadcn.com/docs/components/button" target="_blank" rel="noreferrer">
        shadcn docs
      </a>
    </Button>
  ),
};
