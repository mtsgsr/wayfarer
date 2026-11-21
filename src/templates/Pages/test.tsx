import { fireEvent, render, screen } from "@testing-library/react";
import PageTemplate from ".";

const pushMock = jest.fn();

jest.mock("next/router", () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}));

describe("<PageTemplate />", () => {
  beforeEach(() => {
    pushMock.mockClear();
  });

  it("renders CMS content and highlight sections on the about page", () => {
    render(
      <PageTemplate
        page={{
          slug: "about",
          heading: "About Wayfarer",
          body: {
            html: "<p>Travel notes and photos.</p>",
            text: "Travel notes and photos.",
          },
        }}
      />
    );

    expect(
      screen.getByRole("heading", { name: /about wayfarer/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/travel notes and photos/i)).toBeInTheDocument();
    expect(screen.getByText(/how it works/i)).toBeInTheDocument();
    expect(screen.getByText(/next\.js 13/i)).toBeInTheDocument();

    const sourceLink = screen.getByRole("link", {
      name: /view source on github/i,
    });
    expect(sourceLink).toHaveAttribute(
      "href",
      "https://github.com/mtsgsr/world-map"
    );

    const exploreLink = screen.getByRole("link", { name: /open map/i });
    expect(exploreLink).toHaveAttribute("href", "/");
  });

  it("navigates back to the map when pressing Escape", () => {
    render(
      <PageTemplate
        page={{
          slug: "about",
          heading: "About Wayfarer",
          body: {
            html: "<p>Travel notes and photos.</p>",
            text: "Travel notes and photos.",
          },
        }}
      />
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(pushMock).toHaveBeenCalledWith("/");
  });

  it("renders only CMS content for non-about pages", () => {
    render(
      <PageTemplate
        page={{
          slug: "privacy",
          heading: "Privacy",
          body: {
            html: "<p>Privacy policy text.</p>",
            text: "Privacy policy text.",
          },
        }}
      />
    );

    expect(
      screen.getByRole("heading", { name: /privacy/i })
    ).toBeInTheDocument();
    expect(screen.queryByText(/how it works/i)).not.toBeInTheDocument();
  });
});
