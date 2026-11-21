import { render, screen } from "@testing-library/react";
import Map from ".";

jest.mock("next/router", () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

describe("<Map />", () => {
  it("should render without any marker", () => {
    render(<Map />);

    expect(
      screen.getByRole("link", {
        name: /openstreetmap/i,
      })
    ).toBeInTheDocument();
  });

  it("should render with the marker in correct place and popup preview", () => {
    const place = {
      id: "1",
      name: "Rio de janeiro",
      slug: "rio-de-janeiro",
      location: {
        latitude: 0,
        longitude: 0,
      },
      description: {
        text: "Marvelous city in Brazil",
      },
      gallery: [{ url: "https://sa-east-1.graphassets.com/rio.jpg" }],
    };

    render(<Map places={[place]} />);

    const marker = screen.getByTitle(/rio de janeiro/i);
    expect(marker).toBeInTheDocument();
  });
});
