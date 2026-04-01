import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { z } from "zod";
import { DynamicForm, type FieldConfig } from "@/components/ui/dynamic-form";

type RequestFormValues = {
  assignee: string;
  category: string;
  code: string;
  department: string;
  details?: string;
  requiresDetails: boolean;
  tags: string[];
};

const schema = z.object({
  assignee: z.string().min(1, "Choose an assignee."),
  category: z.string().min(1, "Choose a category."),
  code: z.string().length(2, "Code must have 2 digits."),
  department: z.string().min(1, "Choose a department."),
  details: z.string().optional(),
  requiresDetails: z.boolean(),
  tags: z.array(z.string()).min(1, "Select at least one tag."),
});

const fields: FieldConfig<RequestFormValues>[] = [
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
    name: "requiresDetails",
    label: "Requires details",
    type: "select",
    options: [
      { label: "Yes", value: true },
      { label: "No", value: false },
    ],
  },
  {
    name: "details",
    label: "Details",
    placeholder: "Describe the request",
    visible: (values) => values.requiresDetails,
  },
  {
    name: "tags",
    label: "Tags",
    type: "multiselect",
    options: [
      { label: "Urgent", value: "urgent" },
      { label: "Remote", value: "remote" },
      { label: "Training", value: "training" },
    ],
    maxSelections: 2,
  },
  {
    name: "department",
    label: "Department",
    type: "selectSearchable",
    options: [
      { label: "Design", value: "design" },
      { label: "Engineering", value: "engineering" },
      { label: "People", value: "people" },
    ],
    placeholder: "Choose a department",
  },
  {
    name: "assignee",
    label: "Assignee",
    type: "combobox",
    placeholder: "Choose an assignee",
    comboboxOptions: {
      items: [
        { label: "Alex Rivera", value: "alex" },
        { label: "Maya Lopez", value: "maya" },
        { label: "Jon Carter", value: "jon" },
      ],
      searchPlaceholder: "Search assignee",
    },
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
  title: "Components/DynamicForm",
  component: DynamicForm<RequestFormValues>,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Reusable form builder driven by `FieldConfig[]`, integrated with `react-hook-form` and `zodResolver`.",
      },
    },
  },
  args: {
    defaultValues: {
      assignee: "",
      category: "",
      code: "",
      department: "",
      details: "",
      requiresDetails: false,
      tags: [],
    },
    fields,
    onSubmit: async (values: RequestFormValues) => {
      console.log("Dynamic form submit", values);
    },
    schema,
    submitLabel: "Save request",
  },
} satisfies Meta<typeof DynamicForm<RequestFormValues>>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="mx-auto max-w-3xl rounded-[2rem] bg-card/90 p-6 shadow-[0_30px_80px_-42px_rgba(17,48,105,0.45)]">
      <DynamicForm {...args} />
    </div>
  ),
};
