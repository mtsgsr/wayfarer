import { fireEvent, render, screen } from "@testing-library/react";
import PlaceTemplate from ".";

const pushMock = jest.fn();

jest.mock("next/router", () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}));

const place = {
  slug: "paris",
  name: "Paris",
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
  },
  description: {
    html: "<p>City of Light.</p>",
    text: "City of Light.",
  },
  gallery: [
    {
      url: "https://sa-east-1.graphassets.com/paris-1.jpg",
      width: 1000,
      height: 600,
    },
  ],
};

describe("<PlaceTemplate />", () => {
  beforeEach(() => {
    pushMock.mockClear();
  });

  it("renders place details without Gallery heading and formats coordinates", () => {
    render(<PlaceTemplate place={place} />);

    expect(screen.getByRole("heading", { name: /paris/i })).toBeInTheDocument();
    expect(screen.getByText(/48\.86° N, 2\.35° E/i)).toBeInTheDocument();
    expect(screen.queryByText(/^gallery$/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /all destinations/i })
    ).toHaveAttribute("href", "/");
  });

  it("navigates back to the map when pressing Escape", () => {
    render(<PlaceTemplate place={place} />);

    fireEvent.keyDown(window, { key: "Escape" });

    expect(pushMock).toHaveBeenCalledWith("/");
  });

  it("closes lightbox on Escape without navigating away from the place page", () => {
    render(<PlaceTemplate place={place} />);

    fireEvent.click(
      screen.getByRole("button", { name: /open paris photo 1 of 1/i })
    );
    expect(
      screen.getByRole("dialog", { name: /paris photo viewer/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });

    expect(
      screen.queryByRole("dialog", { name: /paris photo viewer/i })
    ).not.toBeInTheDocument();
    expect(pushMock).not.toHaveBeenCalled();
  });
});
