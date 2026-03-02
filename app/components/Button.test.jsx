import { render, screen } from "@testing-library/react";
import Button from "./Button";

describe("Button component", () => {

    test("renders button with correct label", ( ) => {
        render(<Button label="Click me" />);
        expect(screen.getByText("Click me")).toBeInTheDocument();
    });

});