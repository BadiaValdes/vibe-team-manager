import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TechnologiesScreen } from "@/features/technologies/ui/technologies-screen";
import { FILTER_DEBOUNCE_MS } from "@/shared/constants/filter/filter.constants";

const toastSuccessMock = jest.fn();

jest.mock("sonner", () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccessMock(...args),
    error: jest.fn(),
  },
}));

describe("TechnologiesScreen", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    toastSuccessMock.mockClear();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("renders technologies and creates a new technology through the modal form", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<TechnologiesScreen />);

    expect(screen.getByLabelText("Technologies loading state")).toBeInTheDocument();

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("React")).toBeInTheDocument();
    });

    expect(screen.getByText("May 29, 2013")).toBeInTheDocument();
    expect(screen.getByLabelText("Filter technologies by name")).toBeInTheDocument();
    expect(screen.getByLabelText("Rows per page")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Create technology/i }));

    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    await user.clear(screen.getByLabelText("Name"));
    await user.type(screen.getByLabelText("Name"), "Vite");
    await user.clear(screen.getByLabelText("Description"));
    await user.type(screen.getByLabelText("Description"), "Frontend build tool.");
    await user.type(screen.getByLabelText("Launch date"), "2020-04-20");
    await user.click(screen.getByRole("button", { name: /^Create technology$/i }));

    await waitFor(() => {
      expect(screen.getByText("Vite")).toBeInTheDocument();
    });
    expect(toastSuccessMock).toHaveBeenCalledWith("Created Vite.");
  });

  it("filters technologies by global name and changes page size", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<TechnologiesScreen />);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("React")).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText("Filter technologies by name"), "Docker");
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });

    await waitFor(() => {
      expect(screen.getByText("Docker")).toBeInTheDocument();
      expect(screen.queryByText("React")).not.toBeInTheDocument();
    });

    await user.clear(screen.getByLabelText("Filter technologies by name"));
    act(() => {
      jest.advanceTimersByTime(FILTER_DEBOUNCE_MS);
    });
    await user.selectOptions(screen.getByLabelText("Rows per page"), "5");

    await waitFor(() => {
      expect(screen.getByLabelText("Rows per page")).toHaveValue("5");
      expect(screen.getByText(/Page 1 of 4\. 17 matching technologies\./i)).toBeInTheDocument();
    });
  });

  it("opens delete confirmation and removes a technology", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(<TechnologiesScreen />);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(screen.getByText("Docker")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Delete Docker/i }));

    expect(await screen.findByText(/Delete Docker\?/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Delete technology/i }));

    await waitFor(() => {
      expect(screen.queryByText("Docker")).not.toBeInTheDocument();
    });
  });
});
