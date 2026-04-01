import { act, renderHook, waitFor } from "@testing-library/react";
import { useCollaboratorsController } from "@/features/collaborators/controller/use-collaborators-controller";
import { resetCollaboratorStoreSnapshot } from "@/features/collaborators/service/collaborator-store.service";

const toastSuccessMock = jest.fn();

jest.mock("sonner", () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccessMock(...args),
    error: jest.fn(),
  },
}));

describe("useCollaboratorsController", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    toastSuccessMock.mockClear();
    resetCollaboratorStoreSnapshot();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("creates a collaborator and exposes full details data", async () => {
    const { result } = renderHook(() => useCollaboratorsController());

    act(() => {
      jest.runAllTimers();
    });

    await act(async () => {
      await result.current.onSubmitCollaborator({
        name: "Jordan Miles",
        description: "Delivery-focused collaborator across UI and backend work.",
        age: "27",
        country: "Canada",
        email: "jordan.miles@teman.dev",
        phone: "+1 555 2100",
        createdAt: "2026-03-20",
        yearsOfExperience: "4",
        technologyAssignments: [{ technologyId: "technology-react", level: "5" }],
        stackIds: ["stack-mern"],
        roleIds: ["role-developer"],
      });
    });

    expect(result.current.collaborators[0]?.name).toBe("Jordan Miles");
    expect(result.current.collaborators[0]?.description).toBe(
      "Delivery-focused collaborator across UI and backend work.",
    );
    expect(result.current.collaborators[0]?.technologies[0]?.level).toBe(5);
    expect(result.current.collaborators[0]?.country).toBe("Canada");
    expect(result.current.collaborators[0]?.phone).toBe("+1 555 2100");
    expect(toastSuccessMock).toHaveBeenCalledWith("Created Jordan Miles.");
  });

  it("supports combined filters and resets pagination", () => {
    const { result } = renderHook(() => useCollaboratorsController());

    act(() => {
      jest.runAllTimers();
      result.current.onPageSizeChange(5);
      result.current.onPageChange(2);
    });

    expect(result.current.currentPage).toBe(1);

    act(() => {
      result.current.onProfileFilterChange("alex");
    });

    expect(result.current.filteredCollaboratorsCount).toBe(1);
    expect(result.current.collaborators[0]?.name).toBe("Alex Rivera");

    act(() => {
      result.current.onProfileFilterChange("");
      result.current.onStackTechnologyFilterChange("mern");
      result.current.onRoleFilterChange("developer");
    });

    expect(result.current.filteredCollaboratorsCount).toBe(2);
    expect(result.current.currentPage).toBe(1);
  });

  it("opens delete confirmation and removes a collaborator", () => {
    const { result } = renderHook(() => useCollaboratorsController());

    act(() => {
      jest.runAllTimers();
    });

    act(() => {
      const collaborator = result.current.collaborators[0];
      if (!collaborator) {
        throw new Error("Expected collaborator to exist.");
      }

      result.current.onRequestDeleteCollaborator(collaborator);
    });

    expect(result.current.deleteDialogCollaborator?.name).toBe("Alex Rivera");

    act(() => {
      result.current.onConfirmDelete();
    });

    expect(result.current.collaborators.some((collaborator) => collaborator.name === "Alex Rivera")).toBe(
      false,
    );
    expect(toastSuccessMock).toHaveBeenCalledWith("Deleted Alex Rivera.");
  });

  it("exposes a loading state before the mock data settles", async () => {
    const { result } = renderHook(() => useCollaboratorsController());

    expect(result.current.isLoading).toBe(true);

    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });
});
