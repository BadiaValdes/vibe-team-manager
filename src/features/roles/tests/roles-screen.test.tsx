import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RolesScreen } from "@/features/roles/ui/roles-screen";
import { FILTER_DEBOUNCE_MS } from "@/shared/constants/filter/filter.constants";

const toastSuccessMock = jest.fn();
const toastErrorMock = jest.fn();

jest.mock("sonner", () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccessMock(...args),
    error: (...args: unknown[]) => toastErrorMock(...args),
  },
}));

describe("RolesScreen", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    toastSuccessMock.mockClear();
    toastErrorMock.mockClear();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("renders member roles without header filters and creates a new role", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<RolesScreen />);

    expect(screen.getByLabelText("Member roles loading state")).toBeInTheDocument();

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("Technical Lead")).toBeInTheDocument();
    });
    expect(screen.queryByText(/members assigned/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Filter by description")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Filter roles by name")).toBeInTheDocument();
    expect(screen.getByLabelText("Rows per page")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Create role/i }));

    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    await user.clear(screen.getByLabelText("Name"));
    await user.type(screen.getByLabelText("Name"), "Release Manager");
    await user.clear(screen.getByLabelText("Description"));
    await user.type(
      screen.getByLabelText("Description"),
      "Coordinates go-live readiness and deployment communication.",
    );
    await user.click(screen.getByRole("button", { name: /^Create role$/i }));

    await waitFor(() => {
      expect(screen.getByText("Release Manager")).toBeInTheDocument();
    });
    expect(toastSuccessMock).toHaveBeenCalledWith("Created Release Manager.");
  });

  it("filters roles by global name and changes page size", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<RolesScreen />);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("Technical Lead")).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Filter roles by name"), "Developer");
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });

    await waitFor(() => {
      expect(screen.getByText("Developer")).toBeInTheDocument();
      expect(screen.queryByText("Technical Lead")).not.toBeInTheDocument();
    });

    await user.clear(screen.getByLabelText("Filter roles by name"));
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });
    await user.selectOptions(screen.getByLabelText("Rows per page"), "5");

    await waitFor(() => {
      expect(screen.getByLabelText("Rows per page")).toHaveValue("5");
      expect(screen.getByText(/Page 1 of 2\. 6 matching roles\./i)).toBeInTheDocument();
    });
  });

  it("opens delete confirmation for removable roles", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<RolesScreen />);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("UX Designer")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Delete UX Designer/i }));

    expect(await screen.findByText(/Delete UX Designer\?/i)).toBeInTheDocument();
  });
});
