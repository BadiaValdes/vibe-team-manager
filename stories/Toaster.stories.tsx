import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

function ToasterDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        type="button"
        onClick={() => {
          toast.success("Request created successfully.");
        }}
      >
        Success Toast
      </Button>
      <Button
        type="button"
        variant="secondary"
        onClick={() => {
          toast.error("The request could not be saved.");
        }}
      >
        Error Toast
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => {
          toast.loading("Saving request...");
        }}
      >
        Loading Toast
      </Button>
    </div>
  );
}

const meta = {
  title: "Components/Toaster",
  component: ToasterDemo,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Sonner is mounted globally in Storybook preview, so any story can trigger `toast()` and reuse the same app-level toaster.",
      },
      source: {
        code: `function ToasterDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        type="button"
        onClick={() => {
          toast.success("Request created successfully.");
        }}
      >
        Success Toast
      </Button>
      <Button
        type="button"
        variant="secondary"
        onClick={() => {
          toast.error("The request could not be saved.");
        }}
      >
        Error Toast
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => {
          toast.loading("Saving request...");
        }}
      >
        Loading Toast
      </Button>
    </div>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof ToasterDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
