import { fireEvent, render, screen } from "@testing-library/react";
import Gallery from ".";

const images = [
  {
    url: "https://sa-east-1.graphassets.com/photo-1.jpg",
    width: 1000,
    height: 600,
  },
  {
    url: "https://sa-east-1.graphassets.com/photo-2.jpg",
    width: 1000,
    height: 600,
  },
];

describe("<Gallery />", () => {
  it("renders nothing when images array is empty", () => {
    const { container } = render(<Gallery images={[]} alt="Rio" />);
    expect(container.firstChild).toBeNull();
  });

  it("renders gallery thumbnails and navigates lightbox with controls and keyboard", () => {
    render(<Gallery images={images} alt="Rio de Janeiro" />);

    const firstThumb = screen.getByRole("button", {
      name: /open rio de janeiro photo 1 of 2/i,
    });
    expect(firstThumb).toBeInTheDocument();

    fireEvent.click(firstThumb);

    expect(
      screen.getByRole("dialog", { name: /rio de janeiro photo viewer/i })
    ).toBeInTheDocument();
    expect(screen.getByText("1 / 2")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /next photo/i }));
    expect(screen.getByText("2 / 2")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(screen.getByText("1 / 2")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("dialog", { name: /rio de janeiro photo viewer/i })
    ).not.toBeInTheDocument();
  });
});
