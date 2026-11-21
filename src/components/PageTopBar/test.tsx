import { fireEvent, render, screen } from "@testing-library/react";
import PageTopBar from ".";

const pushMock = jest.fn();

jest.mock("next/router", () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}));

describe("<PageTopBar />", () => {
  beforeEach(() => {
    pushMock.mockClear();
  });

  it("renders back link, ESC hint, and optional badge", () => {
    render(<PageTopBar badge="Wayfarer" />);

    expect(screen.getByRole("link", { name: /back to map/i })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByText("ESC")).toBeInTheDocument();
    expect(screen.getByText("Wayfarer")).toBeInTheDocument();
  });

  it("navigates back on Escape when enabled", () => {
    render(<PageTopBar backHref="/custom" />);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(pushMock).toHaveBeenCalledWith("/custom");
  });

  it("does not navigate on Escape when disableEscape is true", () => {
    render(<PageTopBar disableEscape />);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(pushMock).not.toHaveBeenCalled();
  });
});
