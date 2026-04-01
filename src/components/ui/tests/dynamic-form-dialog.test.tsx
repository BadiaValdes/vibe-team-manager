import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  DynamicFormDialog,
} from "@/components/ui/dynamic-form-dialog";
import type { FieldConfig } from "@/components/ui/dynamic-form";

type DialogFormValues = {
  category: string;
  code: string;
  details?: string;
};

const schema = z.object({
  category: z.string().min(1, "Choose a category."),
  code: z.string().length(2, "Code must have 2 digits."),
  details: z.string().optional(),
});

const fields: FieldConfig<DialogFormValues>[] = [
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

const defaultValues: DialogFormValues = {
  category: "",
  code: "",
  details: "",
};

describe("DynamicFormDialog", () => {
  it("keeps submit disabled until the form is valid and submits from the dialog", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(
      <DynamicFormDialog
        defaultValues={defaultValues}
        description="Capture a request from a modal dialog."
        fields={fields}
        onSubmit={handleSubmit}
        schema={schema}
        submitLabel="Create request"
        title="New request"
        trigger={<Button type="button">Open form</Button>}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Open form" }));

    const submitButton = screen.getByRole("button", { name: "Create request" });
    expect(submitButton).toBeDisabled();

    await user.selectOptions(screen.getByLabelText("Category"), "operations");
    expect(submitButton).toBeDisabled();

    const codeInput = screen.getByLabelText("Code");
    await user.type(codeInput, "7");
    await user.tab();
    expect(codeInput).toHaveValue("07");

    await waitFor(() => {
      expect(submitButton).toBeEnabled();
    });

    await user.click(submitButton);

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        category: "operations",
        code: "07",
        details: "",
      });
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes on cancel and resets the form state when reopened", async () => {
    const user = userEvent.setup();

    render(
      <DynamicFormDialog
        defaultValues={defaultValues}
        fields={fields}
        onSubmit={jest.fn()}
        schema={schema}
        title="New request"
        trigger={<Button type="button">Open form</Button>}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Open form" }));
    await user.selectOptions(screen.getByLabelText("Category"), "technology");
    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open form" }));

    expect(screen.getByLabelText("Category")).toHaveValue("");
    expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();
  });
});
