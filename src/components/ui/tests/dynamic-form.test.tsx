import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { z } from "zod";
import { DynamicForm, type FieldConfig } from "@/components/ui/dynamic-form";

type DynamicFormValues = {
  category: string;
  requiresDetails: boolean;
  details?: string;
  tags: string[];
  department: string;
  assignee: string;
  code: string;
};

const schema = z.object({
  category: z.string().min(1, "Choose a category."),
  requiresDetails: z.boolean(),
  details: z.string().optional(),
  tags: z.array(z.string()).min(1, "Select at least one tag."),
  department: z.string().min(1, "Choose a department."),
  assignee: z.string().min(1, "Choose an assignee."),
  code: z.string().length(2, "Code must have 2 digits."),
});

const loadMore = jest.fn<
  Promise<Array<{ label: string; value: string }>>,
  [number, string | undefined, number | undefined]
>();

const fields: FieldConfig<DynamicFormValues>[] = [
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
    placeholder: "Explain the request",
    visible: (values) => values.requiresDetails,
    disabled: (values) => values.category === "technology",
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
      items: [],
      emptyMessage: "No assignees found.",
      loadMore,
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

const defaultValues: DynamicFormValues = {
  assignee: "",
  category: "",
  code: "",
  department: "",
  details: "",
  requiresDetails: false,
  tags: [],
};

describe("DynamicForm", () => {
  beforeEach(() => {
    loadMore.mockReset();
  });

  it("renders fields dynamically and reacts to visibility and disabled rules", async () => {
    const user = userEvent.setup();

    render(
      <DynamicForm
        defaultValues={defaultValues}
        fields={fields}
        onSubmit={jest.fn()}
        schema={schema}
      />,
    );

    expect(screen.queryByLabelText("Details")).not.toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Requires details"), "true");

    const detailsInput = screen.getByLabelText("Details");
    expect(detailsInput).toBeEnabled();

    await user.selectOptions(screen.getByLabelText("Category"), "technology");
    expect(screen.getByLabelText("Details")).toBeDisabled();
  });

  it("validates with zod, formats text input and submits normalized values", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(
      <DynamicForm
        defaultValues={defaultValues}
        fields={fields}
        onSubmit={handleSubmit}
        schema={schema}
        submitLabel="Save request"
      />,
    );

    await user.click(screen.getByRole("button", { name: "Save request" }));

    expect(await screen.findByText("Choose a category.")).toBeInTheDocument();
    expect(screen.getByText("Select at least one tag.")).toBeInTheDocument();
    expect(screen.getByText("Choose a department.")).toBeInTheDocument();
    expect(screen.getByText("Choose an assignee.")).toBeInTheDocument();
    expect(screen.getByText("Code must have 2 digits.")).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Category"), "operations");
    await user.selectOptions(screen.getByLabelText("Requires details"), "false");
    await user.click(screen.getByRole("button", { name: "Urgent" }));

    await user.click(screen.getByRole("button", { name: "Department" }));
    await user.type(screen.getByPlaceholderText("Search..."), "engi");
    await user.click(screen.getByRole("button", { name: "Engineering" }));

    loadMore.mockResolvedValueOnce([
      { label: "Alex Rivera", value: "alex" },
      { label: "Maya Lopez", value: "maya" },
    ]);

    await user.click(screen.getByRole("button", { name: "Assignee" }));
    expect(await screen.findByText("Alex Rivera")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Alex Rivera" }));

    const codeInput = screen.getByLabelText("Code");
    await user.type(codeInput, "7x");
    expect(codeInput).toHaveValue("7");

    await user.tab();
    expect(codeInput).toHaveValue("07");

    await user.click(screen.getByRole("button", { name: "Save request" }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        {
          assignee: "alex",
          category: "operations",
          code: "07",
          department: "engineering",
          requiresDetails: false,
          tags: ["urgent"],
        },
        expect.anything(),
      );
    });
  });

  it("loads combobox options asynchronously and supports pagination", async () => {
    const user = userEvent.setup();

    loadMore
      .mockResolvedValueOnce([{ label: "Alex Rivera", value: "alex" }])
      .mockResolvedValueOnce([{ label: "Jon Carter", value: "jon" }]);

    render(
      <DynamicForm
        defaultValues={defaultValues}
        fields={[
          {
            ...fields[5],
            comboboxOptions: {
              ...fields[5].comboboxOptions,
              hasMore: true,
            },
          },
        ]}
        onSubmit={jest.fn()}
        schema={z.object({ assignee: z.string() }) as unknown as z.ZodType<DynamicFormValues>}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Assignee" }));

    expect(await screen.findByText("Alex Rivera")).toBeInTheDocument();
    expect(loadMore).toHaveBeenCalledWith(1, undefined, 20);

    await user.click(screen.getByRole("button", { name: "Load more" }));

    await waitFor(() => {
      expect(loadMore).toHaveBeenCalledWith(2, undefined, 20);
    });
    expect(await screen.findByText("Jon Carter")).toBeInTheDocument();
  });
});
