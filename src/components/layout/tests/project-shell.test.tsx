import { render, screen } from "@testing-library/react";
import { ProjectShell } from "@/components/layout/project-shell";

jest.mock("next/link", () => {
  return function MockLink({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  };
});

const usePathnameMock = jest.fn();

jest.mock("next/navigation", () => ({
  usePathname: () => usePathnameMock(),
}));

describe("ProjectShell", () => {
  beforeEach(() => {
    usePathnameMock.mockReturnValue("/nomenclators/member-roles");
  });

  it("renders the current section, navigation, and children", () => {
    const { container } = render(
      <ProjectShell>
        <div>Shell content</div>
      </ProjectShell>,
    );

    expect(screen.getByText("TeMan")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Overview/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("button", { name: /Nomenclators/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("link", { name: /Member Roles/i })).toHaveAttribute(
      "href",
      "/nomenclators/member-roles",
    );
    expect(screen.getByRole("link", { name: /Member Roles/i })).toHaveClass("w-full");
    expect(screen.queryByLabelText("Quick search")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Member Roles" })).toBeInTheDocument();
    expect(screen.getByText("Shell content")).toBeInTheDocument();
    expect(container.querySelector("aside")).toHaveClass("lg:shrink-0");
  });

  it("highlights collaborators as a direct navigation section", () => {
    usePathnameMock.mockReturnValue("/collaborators");

    render(
      <ProjectShell>
        <div>Shell content</div>
      </ProjectShell>,
    );

    expect(screen.getByRole("link", { name: /Collaborators/i })).toHaveAttribute(
      "href",
      "/collaborators",
    );
    expect(screen.getByRole("heading", { name: "Collaborators" })).toBeInTheDocument();
  });

  it("keeps nomenclators expanded and highlights technologies as the current section", () => {
    usePathnameMock.mockReturnValue("/nomenclators/technologies");

    render(
      <ProjectShell>
        <div>Shell content</div>
      </ProjectShell>,
    );

    expect(screen.getByRole("button", { name: /Nomenclators/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("link", { name: /Technologies/i })).toHaveAttribute(
      "href",
      "/nomenclators/technologies",
    );
    expect(screen.getByRole("link", { name: /Technologies/i })).toHaveClass("w-full");
    expect(screen.getByRole("heading", { name: "Technologies" })).toBeInTheDocument();
  });

  it("keeps nomenclators expanded and highlights stack as the current section", () => {
    usePathnameMock.mockReturnValue("/nomenclators/stack");

    render(
      <ProjectShell>
        <div>Shell content</div>
      </ProjectShell>,
    );

    expect(screen.getByRole("button", { name: /Nomenclators/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("link", { name: /^Stack$/i })).toHaveAttribute(
      "href",
      "/nomenclators/stack",
    );
    expect(screen.getByRole("heading", { name: "Stack" })).toBeInTheDocument();
  });
});
