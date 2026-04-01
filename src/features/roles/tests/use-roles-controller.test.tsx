import { act, renderHook, waitFor } from "@testing-library/react";
import { useRolesController } from "@/features/roles/controller/use-roles-controller";

const toastSuccessMock = jest.fn();
const toastErrorMock = jest.fn();

jest.mock("sonner", () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccessMock(...args),
    error: (...args: unknown[]) => toastErrorMock(...args),
  },
}));

describe("useRolesController", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    toastSuccessMock.mockClear();
    toastErrorMock.mockClear();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("creates a role and resets the current page to the first page", async () => {
    const { result } = renderHook(() => useRolesController());

    act(() => {
      jest.runAllTimers();
    });

    act(() => {
      result.current.onPageChange(2);
    });

    expect(result.current.currentPage).toBe(1);

    await act(async () => {
      await result.current.onSubmitRole({
        name: "Platform Analyst",
        description: "Maintains delivery metrics and role clarity.",
      });
    });

    expect(result.current.currentPage).toBe(1);
    expect(result.current.roles[0]?.name).toBe("Platform Analyst");
    expect(toastSuccessMock).toHaveBeenCalledWith("Created Platform Analyst.");
  });

  it("blocks delete attempts for used roles", () => {
    const { result } = renderHook(() => useRolesController());

    act(() => {
      jest.runAllTimers();
    });

    act(() => {
      const usedRole = result.current.roles.find((role) => role.isInUse);
      if (!usedRole) {
        throw new Error("Expected a used role in the mock dataset.");
      }

      result.current.onRequestDeleteRole(usedRole);
    });

    expect(result.current.deleteDialogRole).toBeNull();
    expect(toastErrorMock).toHaveBeenCalled();
  });

  it("deletes an unused role after confirmation", () => {
    const { result } = renderHook(() => useRolesController());

    act(() => {
      jest.runAllTimers();
    });

    act(() => {
      const removableRole = result.current.roles.find((role) => !role.isInUse);
      if (!removableRole) {
        throw new Error("Expected an unused role in the mock dataset.");
      }

      result.current.onRequestDeleteRole(removableRole);
    });

    expect(result.current.deleteDialogRole?.name).toBe("UX Designer");

    act(() => {
      result.current.onConfirmDelete();
    });

    expect(result.current.roles.some((role) => role.name === "UX Designer")).toBe(false);
    expect(toastSuccessMock).toHaveBeenCalledWith("Deleted UX Designer.");
  });

  it("exposes a loading state before the mock data settles", async () => {
    const { result } = renderHook(() => useRolesController());

    expect(result.current.isLoading).toBe(true);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it("resets pagination after global filtering and supports page-size changes", () => {
    const { result } = renderHook(() => useRolesController());

    act(() => {
      jest.runAllTimers();
    });

    act(() => {
      result.current.onPageSizeChange(5);
      result.current.onPageChange(2);
    });

    expect(result.current.currentPage).toBe(2);
    expect(result.current.pageSize).toBe(5);
    expect(result.current.pageCount).toBe(2);

    act(() => {
      result.current.onGlobalFilterChange("Developer");
    });

    expect(result.current.currentPage).toBe(1);
    expect(result.current.filteredRolesCount).toBe(1);
    expect(result.current.roles[0]?.name).toBe("Developer");
  });
});
