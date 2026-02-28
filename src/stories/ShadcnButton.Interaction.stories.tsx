import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { Button } from "@/components/ui/button";

const meta = {
  title: "Shadcn/Button/Interaction",
  component: Button,
  args: {
    children: "Button",
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Behavioral stories with play functions for interaction, keyboard focus, and strict a11y validation.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ClickCallsHandler: Story = {
  args: {
    children: "Click Me",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /click me/i });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const DisabledDoesNotCallHandler: Story = {
  args: {
    children: "Cannot Click",
    disabled: true,
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /cannot click/i });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(0);
  },
};

export const KeyboardFocus: Story = {
  args: {
    children: "Focusable",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /focusable/i });
    await userEvent.tab();
    await expect(button).toHaveFocus();
  },
};

export const A11yStrict: Story = {
  args: {
    children: "A11y Checked",
  },
  parameters: {
    a11y: {
      test: "error",
    },
  },
};
