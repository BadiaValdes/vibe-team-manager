import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CollaboratorsScreen } from "@/features/collaborators/ui/collaborators-screen";
import { resetCollaboratorStoreSnapshot } from "@/features/collaborators/service/collaborator-store.service";
import { FILTER_DEBOUNCE_MS } from "@/shared/constants/filter/filter.constants";

const toastSuccessMock = jest.fn();

jest.mock("sonner", () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccessMock(...args),
    error: jest.fn(),
  },
}));

describe("CollaboratorsScreen", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    toastSuccessMock.mockClear();
    resetCollaboratorStoreSnapshot();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  it("renders collaborators and creates a new collaborator through the modal form", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<CollaboratorsScreen />);

    expect(screen.getByLabelText("Collaborators loading state")).toBeInTheDocument();

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("Alex Rivera")).toBeInTheDocument();
    });

    expect(screen.getByLabelText("Filter collaborators by name or email")).toBeInTheDocument();
    expect(screen.getByLabelText("Filter collaborators by stack or technology")).toBeInTheDocument();
    expect(screen.getByLabelText("Filter collaborators by role")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Create collaborator/i }));

    const dialog = await screen.findByRole("dialog");

    await user.type(within(dialog).getByLabelText("Name"), "Jordan Miles");
    await user.type(
      within(dialog).getByLabelText("Description"),
      "Delivery-focused collaborator across UI and backend work.",
    );
    await user.type(within(dialog).getByLabelText("Email"), "jordan.miles@teman.dev");
    await user.type(within(dialog).getByLabelText("Phone"), "+1 555 2100");
    await user.type(within(dialog).getByLabelText("Country"), "Canada");
    await user.type(within(dialog).getByLabelText("Age"), "27");
    await user.type(within(dialog).getByLabelText("Years of experience"), "4");
    await user.type(within(dialog).getByLabelText("Created date"), "2026-03-20");

    await user.click(within(dialog).getByRole("button", { name: /^Next$/i }));

    await waitFor(() => {
      expect(screen.getByLabelText("Search technologies")).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Search technologies"), "react");
    await user.click(
      within(dialog)
        .getAllByRole("button")
        .find((button) => button.textContent?.trim().startsWith("React")),
    );
    expect(screen.getByLabelText("Level for React")).toHaveValue("0");
    await user.click(within(dialog).getByRole("button", { name: /^Next$/i }));

    await waitFor(() => {
      expect(screen.getByLabelText("Search stacks")).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Search stacks"), "mern");
    await user.click(
      within(dialog)
        .getAllByRole("button")
        .find((button) => button.textContent?.trim().startsWith("MERN")),
    );
    await user.type(screen.getByLabelText("Search roles"), "developer");
    await user.click(
      within(dialog)
        .getAllByRole("button")
        .find((button) => button.textContent?.trim().startsWith("Developer")),
    );
    await user.click(within(dialog).getByRole("button", { name: /^Next$/i }));

    await waitFor(() => {
      expect(within(dialog).getByRole("button", { name: /^Create collaborator$/i })).toBeEnabled();
    });

    await user.click(within(dialog).getByRole("button", { name: /^Create collaborator$/i }));

    await waitFor(() => {
      expect(screen.getByText("Jordan Miles")).toBeInTheDocument();
    });

    expect(toastSuccessMock).toHaveBeenCalledWith("Created Jordan Miles.");
  });

  it("renders a dedicated details link for each collaborator", async () => {

    render(<CollaboratorsScreen />);

    act(() => {
      jest.runAllTimers();
    });

    const collaboratorName = await screen.findByText("Alex Rivera");
    const row = collaboratorName.closest("tr");

    if (!row) {
      throw new Error("Expected Alex Rivera row to exist.");
    }

    expect(within(row).getByRole("link", { name: /Details/i })).toHaveAttribute(
      "href",
      "/collaborators/collaborator-alex-rivera",
    );
  });

  it("filters collaborators, changes page size, and deletes a collaborator", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<CollaboratorsScreen />);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("Priya Nair")).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Filter collaborators by name or email"), "maya");
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });

    await waitFor(() => {
      expect(screen.getByText("Maya Chen")).toBeInTheDocument();
      expect(screen.queryByText("Alex Rivera")).not.toBeInTheDocument();
    });

    await user.clear(screen.getByLabelText("Filter collaborators by name or email"));
    await user.type(screen.getByLabelText("Filter collaborators by stack or technology"), "mern");
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });

    await waitFor(() => {
      expect(screen.getByText("Alex Rivera")).toBeInTheDocument();
      expect(screen.queryByText("Daniel Ortiz")).not.toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Filter collaborators by role"), "designer");
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });

    await waitFor(() => {
      expect(screen.getByText("Sofia Martin")).toBeInTheDocument();
      expect(screen.queryByText("Alex Rivera")).not.toBeInTheDocument();
    });

    await user.clear(screen.getByLabelText("Filter collaborators by name or email"));
    await user.clear(screen.getByLabelText("Filter collaborators by stack or technology"));
    await user.clear(screen.getByLabelText("Filter collaborators by role"));
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });

    await user.selectOptions(screen.getByLabelText("Rows per page"), "5");

    await waitFor(() => {
      expect(screen.getByText(/Page 1 of 1\. 5 matching collaborators\./i)).toBeInTheDocument();
    });

    const targetRow = screen.getByText("Priya Nair").closest("tr");

    if (!targetRow) {
      throw new Error("Expected Priya Nair row to exist.");
    }

    await user.click(within(targetRow).getByRole("button", { name: /Delete Priya Nair/i }));

    expect(await screen.findByText(/Delete Priya Nair\?/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Delete collaborator/i }));

    await waitFor(() => {
      expect(screen.queryByText("Priya Nair")).not.toBeInTheDocument();
    });

    expect(toastSuccessMock).toHaveBeenCalledWith("Deleted Priya Nair.");
  });
});
