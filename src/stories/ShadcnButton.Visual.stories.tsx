import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

const meta = {
  title: "Shadcn/Button/Visual",
  component: Button,
  args: {
    children: "Button",
    variant: "default",
    size: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
    },
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
    disabled: {
      control: "boolean",
    },
    asChild: {
      control: "boolean",
    },
    children: {
      control: "text",
    },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Visual permutations for shadcn Button variants, sizes, and state combinations.",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Destructive: Story = {
  args: {
    variant: "destructive",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
  },
};

export const Link: Story = {
  args: {
    variant: "link",
    children: "Open Link",
  },
};

export const ExtraSmall: Story = {
  args: {
    size: "xs",
    children: "XS",
  },
};

export const Small: Story = {
  args: {
    size: "sm",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
  },
};

export const IconDefault: Story = {
  args: {
    size: "icon",
    children: <Plus />,
    "aria-label": "Add item",
  },
};

export const IconXs: Story = {
  args: {
    size: "icon-xs",
    children: <Plus />,
    "aria-label": "Add item",
  },
};

export const IconSm: Story = {
  args: {
    size: "icon-sm",
    children: <Plus />,
    "aria-label": "Add item",
  },
};

export const IconLg: Story = {
  args: {
    size: "icon-lg",
    children: <Plus />,
    "aria-label": "Add item",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const DestructiveDisabled: Story = {
  args: {
    variant: "destructive",
    children: "Delete",
    disabled: true,
  },
};
