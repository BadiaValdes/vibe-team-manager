import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StackScreen } from "@/features/stack/ui/stack-screen";
import { FILTER_DEBOUNCE_MS } from "@/shared/constants/filter/filter.constants";

const toastSuccessMock = jest.fn();

jest.mock("sonner", () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccessMock(...args),
    error: jest.fn(),
  },
}));

describe("StackScreen", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    toastSuccessMock.mockClear();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("renders stacks and creates a new stack through the modal form", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<StackScreen />);

    expect(screen.getByLabelText("Stack loading state")).toBeInTheDocument();

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("MERN")).toBeInTheDocument();
    });

    expect(screen.getByLabelText("Filter stacks by name")).toBeInTheDocument();
    expect(screen.getByLabelText("Filter stacks by technology")).toBeInTheDocument();
    expect(screen.getByLabelText("Rows per page")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Create stack/i }));

    const dialog = await screen.findByRole("dialog");

    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: /^Create stack$/i })).toBeDisabled();

    await user.type(within(dialog).getByLabelText("Name"), "Platform Core");
    await user.type(
      within(dialog).getByLabelText("Description"),
      "Shared frontend and delivery stack.",
    );
    await user.type(within(dialog).getByLabelText("Search technologies"), "type");
    await user.click(within(dialog).getByRole("button", { name: /TypeScript/i }));
    await user.clear(within(dialog).getByLabelText("Search technologies"));
    await user.type(within(dialog).getByLabelText("Search technologies"), "dock");
    await user.click(within(dialog).getByRole("button", { name: /Docker/i }));
    await waitFor(() => {
      expect(within(dialog).getByRole("button", { name: /^Create stack$/i })).toBeEnabled();
    });
    await user.click(within(dialog).getByRole("button", { name: /^Create stack$/i }));

    await waitFor(() => {
      expect(screen.getByText("Platform Core")).toBeInTheDocument();
    });

    expect(toastSuccessMock).toHaveBeenCalledWith("Created Platform Core.");
  });

  it("opens stack details and shows all associated technologies", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<StackScreen />);

    act(() => {
      jest.runAllTimers();
    });

    const stackName = await screen.findByText("MERN");
    const row = stackName.closest("tr");

    if (!row) {
      throw new Error("Expected MERN row to exist.");
    }

    await user.click(within(row).getByRole("button", { name: /Details/i }));

    const dialog = await screen.findByRole("dialog");

    expect(within(dialog).getByText("Associated technologies")).toBeInTheDocument();
    expect(within(dialog).getByText("MongoDB")).toBeInTheDocument();
    expect(within(dialog).getByText("Express")).toBeInTheDocument();
    expect(within(dialog).getByText("React")).toBeInTheDocument();
    expect(within(dialog).getByText("Node.js")).toBeInTheDocument();
  });

  it("filters stacks by name and technology, changes page size, and deletes a stack", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<StackScreen />);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("FullStack Web")).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Filter stacks by name"), "lamp");
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });

    await waitFor(() => {
      expect(screen.getByText("LAMP")).toBeInTheDocument();
      expect(screen.queryByText("MERN")).not.toBeInTheDocument();
    });

    await user.clear(screen.getByLabelText("Filter stacks by name"));
    await user.type(screen.getByLabelText("Filter stacks by technology"), "mongo");
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });

    await waitFor(() => {
      expect(screen.getByText("MERN")).toBeInTheDocument();
      expect(screen.getByText("MEAN")).toBeInTheDocument();
      expect(screen.queryByText("LAMP")).not.toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Filter stacks by name"), "mean");
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });

    await waitFor(() => {
      expect(screen.getByText("MEAN")).toBeInTheDocument();
      expect(screen.queryByText("MERN")).not.toBeInTheDocument();
    });

    await user.clear(screen.getByLabelText("Filter stacks by name"));
    await user.clear(screen.getByLabelText("Filter stacks by technology"));
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });
    await user.selectOptions(screen.getByLabelText("Rows per page"), "5");

    await waitFor(() => {
      expect(screen.getByText(/Page 1 of 1\. 5 matching stacks\./i)).toBeInTheDocument();
    });

    const fullStackWeb = screen.getByText("FullStack Web").closest("tr");

    if (!fullStackWeb) {
      throw new Error("Expected FullStack Web row to exist.");
    }

    await user.click(within(fullStackWeb).getByRole("button", { name: /Delete FullStack Web/i }));

    expect(await screen.findByText(/Delete FullStack Web\?/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Delete stack/i }));

    await waitFor(() => {
      expect(screen.queryByText("FullStack Web")).not.toBeInTheDocument();
    });

    expect(toastSuccessMock).toHaveBeenCalledWith("Deleted FullStack Web.");
  });
});
