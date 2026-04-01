import { act, renderHook, waitFor } from "@testing-library/react";
import { useTechnologiesController } from "@/features/technologies/controller/use-technologies-controller";

const toastSuccessMock = jest.fn();

jest.mock("sonner", () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccessMock(...args),
    error: jest.fn(),
  },
}));

describe("useTechnologiesController", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    toastSuccessMock.mockClear();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("creates a technology and resets the current page to the first page", async () => {
    const { result } = renderHook(() => useTechnologiesController());

    act(() => {
      jest.runAllTimers();
    });

    act(() => {
      result.current.onPageChange(2);
    });

    expect(result.current.currentPage).toBe(1);

    await act(async () => {
      await result.current.onSubmitTechnology({
        name: "Vite",
        description: "Frontend build tool.",
        launchDate: "2020-04-20",
      });
    });

    expect(result.current.currentPage).toBe(1);
    expect(result.current.technologies[0]?.name).toBe("Vite");
    expect(result.current.technologies[0]?.yearsOfExistenceLabel).toBeDefined();
    expect(toastSuccessMock).toHaveBeenCalledWith("Created Vite.");
  });

  it("opens a delete dialog and deletes a technology after confirmation", () => {
    const { result } = renderHook(() => useTechnologiesController());

    act(() => {
      jest.runAllTimers();
    });

    act(() => {
      const removableTechnology = result.current.technologies[0];
      if (!removableTechnology) {
        throw new Error("Expected a technology in the mock dataset.");
      }

      result.current.onRequestDeleteTechnology(removableTechnology);
    });

    expect(result.current.deleteDialogTechnology?.name).toBe("React");

    act(() => {
      result.current.onConfirmDelete();
    });

    expect(result.current.technologies.some((technology) => technology.name === "React")).toBe(
      false,
    );
    expect(toastSuccessMock).toHaveBeenCalledWith("Deleted React.");
  });

  it("exposes a loading state before the mock data settles", async () => {
    const { result } = renderHook(() => useTechnologiesController());

    expect(result.current.isLoading).toBe(true);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it("resets pagination after global filtering and supports page-size changes", () => {
    const { result } = renderHook(() => useTechnologiesController());

    act(() => {
      jest.runAllTimers();
    });

    act(() => {
      result.current.onPageSizeChange(5);
      result.current.onPageChange(2);
    });

    expect(result.current.currentPage).toBe(1);
    expect(result.current.pageSize).toBe(5);

    act(() => {
      result.current.onGlobalFilterChange("Next");
    });

    expect(result.current.currentPage).toBe(1);
    expect(result.current.filteredTechnologiesCount).toBe(1);
    expect(result.current.technologies[0]?.name).toBe("Next.js");
  });
});
