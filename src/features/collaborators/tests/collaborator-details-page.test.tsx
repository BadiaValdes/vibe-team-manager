import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CollaboratorDetailsPage } from "@/features/collaborators/ui/collaborator-details-page";
import { resetCollaboratorStoreSnapshot } from "@/features/collaborators/service/collaborator-store.service";
import { copyTextToClipboard } from "@/shared/service/clipboard.service";

const clipboardWriteTextMock = jest.fn();
const toastSuccessMock = jest.fn();

jest.mock("@/shared/service/clipboard.service", () => ({
  copyTextToClipboard: jest.fn(),
}));

jest.mock("sonner", () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccessMock(...args),
    error: jest.fn(),
  },
}));

describe("CollaboratorDetailsPage", () => {
  beforeEach(() => {
    resetCollaboratorStoreSnapshot();
    toastSuccessMock.mockClear();
    clipboardWriteTextMock.mockReset();
    clipboardWriteTextMock.mockResolvedValue(undefined);
    (copyTextToClipboard as jest.Mock).mockImplementation(clipboardWriteTextMock);
  });

  it("shows all collaborator information on a redesigned details page", () => {
    render(<CollaboratorDetailsPage collaboratorId="collaborator-alex-rivera" />);

    expect(screen.getByRole("heading", { name: "Alex Rivera" })).toBeInTheDocument();
    expect(screen.getByText("Collaborator profile")).toBeInTheDocument();
    expect(screen.getByText("alex.rivera@teman.dev")).toBeInTheDocument();
    expect(
      screen.getByText("Frontend-oriented technical lead focused on scalable React platforms."),
    ).toBeInTheDocument();
    expect(screen.getByText("+1 555 0101")).toBeInTheDocument();
    expect(screen.getByText("United States")).toBeInTheDocument();
    expect(screen.getByText("Level 5/5")).toBeInTheDocument();
    expect(screen.getByText("Technical Lead")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Alex Rivera" })).toHaveAttribute(
      "src",
      expect.stringContaining(encodeURIComponent("https://randomuser.me/api/portraits/men/32.jpg")),
    );
  });

  it("allows editing the collaborator from the details page", async () => {
    const user = userEvent.setup();

    render(<CollaboratorDetailsPage collaboratorId="collaborator-alex-rivera" />);

    await user.click(screen.getByRole("button", { name: /Edit collaborator/i }));

    const dialog = await screen.findByRole("dialog");
    const descriptionField = within(dialog).getByLabelText("Description");

    await user.clear(descriptionField);
    await user.type(descriptionField, "Updated collaborator profile from details.");
    await user.click(within(dialog).getByRole("button", { name: /^Next$/i }));
    await user.click(within(dialog).getByRole("button", { name: /^Next$/i }));
    await user.click(within(dialog).getByRole("button", { name: /^Next$/i }));
    await user.click(within(dialog).getByRole("button", { name: /Save changes/i }));

    await waitFor(() => {
      expect(
        screen.getByText("Updated collaborator profile from details."),
      ).toBeInTheDocument();
    });

    expect(toastSuccessMock).toHaveBeenCalledWith("Updated Alex Rivera.");
  });

  it("shares the collaborator profile link through a modal", async () => {
    const user = userEvent.setup();

    render(<CollaboratorDetailsPage collaboratorId="collaborator-alex-rivera" />);

    await user.click(screen.getByRole("button", { name: /Share profile/i }));

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByLabelText("Collaborator share link")).toHaveValue(
      "http://localhost/collaborators/collaborator-alex-rivera",
    );

    await user.click(within(dialog).getByRole("button", { name: /Copy link/i }));

    await waitFor(() => {
      expect(clipboardWriteTextMock).toHaveBeenCalledWith(
        "http://localhost/collaborators/collaborator-alex-rivera",
      );
    });
    expect(toastSuccessMock).toHaveBeenCalledWith("Collaborator link copied.");
  });

  it("shows a not found state when the collaborator does not exist", () => {
    render(<CollaboratorDetailsPage collaboratorId="missing-collaborator" />);

    expect(screen.getByRole("heading", { name: "Collaborator not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to collaborators/i })).toHaveAttribute(
      "href",
      "/collaborators",
    );
  });
});
