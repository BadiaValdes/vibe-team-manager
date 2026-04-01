import { act, renderHook, waitFor } from "@testing-library/react";
import { useStackController } from "@/features/stack/controller/use-stack-controller";

const toastSuccessMock = jest.fn();

jest.mock("sonner", () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccessMock(...args),
    error: jest.fn(),
  },
}));

describe("useStackController", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    toastSuccessMock.mockClear();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("creates a stack and exposes the associated technologies in the details view", async () => {
    const { result } = renderHook(() => useStackController());

    act(() => {
      jest.runAllTimers();
    });

    await act(async () => {
      await result.current.onSubmitStack({
        name: "Platform Core",
        description: "Shared frontend and delivery stack.",
        technologyIds: ["technology-react", "technology-typescript"],
      });
    });

    expect(result.current.stacks[0]?.name).toBe("Platform Core");
    expect(toastSuccessMock).toHaveBeenCalledWith("Created Platform Core.");

    act(() => {
      const createdStack = result.current.stacks[0];
      if (!createdStack) {
        throw new Error("Expected the created stack to exist.");
      }

      result.current.onRequestStackDetails(createdStack);
    });

    expect(result.current.detailDialogStack?.technologies.map((technology) => technology.name)).toEqual(
      ["React", "TypeScript"],
    );
  });

  it("resets pagination after name and technology filtering and supports page-size changes", async () => {
    const { result } = renderHook(() => useStackController());

    act(() => {
      jest.runAllTimers();
    });

    await act(async () => {
      await result.current.onSubmitStack({
        name: "Platform Core",
        description: "Shared frontend and delivery stack.",
        technologyIds: ["technology-react", "technology-typescript"],
      });
    });

    act(() => {
      result.current.onPageSizeChange(5);
      result.current.onPageChange(2);
    });

    expect(result.current.currentPage).toBe(2);
    expect(result.current.pageSize).toBe(5);

    act(() => {
      result.current.onGlobalFilterChange("MERN");
    });

    expect(result.current.currentPage).toBe(1);
    expect(result.current.filteredStacksCount).toBe(1);
    expect(result.current.stacks[0]?.name).toBe("MERN");

    act(() => {
      result.current.onGlobalFilterChange("");
      result.current.onTechnologyFilterChange("mongo");
    });

    expect(result.current.currentPage).toBe(1);
    expect(result.current.filteredStacksCount).toBe(2);
    expect(result.current.stacks.map((stack) => stack.name)).toEqual(["MERN", "MEAN"]);

    act(() => {
      result.current.onGlobalFilterChange("mean");
    });

    expect(result.current.filteredStacksCount).toBe(1);
    expect(result.current.stacks[0]?.name).toBe("MEAN");
  });

  it("opens delete confirmation and removes a stack after confirmation", () => {
    const { result } = renderHook(() => useStackController());

    act(() => {
      jest.runAllTimers();
    });

    act(() => {
      const removableStack = result.current.stacks[0];
      if (!removableStack) {
        throw new Error("Expected a stack in the mock dataset.");
      }

      result.current.onRequestDeleteStack(removableStack);
    });

    expect(result.current.deleteDialogStack?.name).toBe("MERN");

    act(() => {
      result.current.onConfirmDelete();
    });

    expect(result.current.stacks.some((stack) => stack.name === "MERN")).toBe(false);
    expect(toastSuccessMock).toHaveBeenCalledWith("Deleted MERN.");
  });

  it("exposes a loading state before the mock data settles", async () => {
    const { result } = renderHook(() => useStackController());

    expect(result.current.isLoading).toBe(true);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });
});
