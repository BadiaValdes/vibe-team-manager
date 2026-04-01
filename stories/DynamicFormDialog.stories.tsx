import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import type { FieldConfig } from "@/components/ui/dynamic-form";
import { DynamicFormDialog } from "@/components/ui/dynamic-form-dialog";

type RequestDialogValues = {
  category: string;
  code: string;
  details?: string;
  priority: string;
};

const schema = z.object({
  category: z.string().min(1, "Choose a category."),
  code: z.string().length(2, "Code must have 2 digits."),
  details: z.string().optional(),
  priority: z.string().min(1, "Choose a priority."),
});

const fields: FieldConfig<RequestDialogValues>[] = [
  {
    name: "category",
    label: "Category",
    type: "select",
    options: [
      { label: "Operations", value: "operations" },
      { label: "Technology", value: "technology" },
    ],
    placeholder: "Pick a category",
  },
  {
    name: "priority",
    label: "Priority",
    type: "selectSearchable",
    options: [
      { label: "Low", value: "low" },
      { label: "Medium", value: "medium" },
      { label: "High", value: "high" },
    ],
    placeholder: "Choose a priority",
  },
  {
    name: "details",
    label: "Details",
    placeholder: "Describe the request",
  },
  {
    name: "code",
    label: "Code",
    placeholder: "00",
    formatOnInput: (value) => value.replace(/\D/g, ""),
    formatOnInputMaxLength: 2,
    formatOnBlur: (value) => value.padStart(2, "0"),
  },
];

const meta = {
  title: "Components/DynamicFormDialog",
  component: DynamicFormDialog<RequestDialogValues>,
  tags: ["autodocs"],
  args: {
    defaultValues: {
      category: "",
      code: "",
      details: "",
      priority: "",
    },
    description: "Create a request without leaving the current page.",
    fields,
    onSubmit: async (values: RequestDialogValues) => {
      console.log("Dynamic form dialog submit", values);
    },
    schema,
    submitLabel: "Create request",
    title: "New request",
    trigger: <Button type="button">Open form dialog</Button>,
  },
} satisfies Meta<typeof DynamicFormDialog<RequestDialogValues>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
