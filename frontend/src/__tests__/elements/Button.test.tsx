import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../../elements/Button";

describe("Button", () => {
	it("renders its children", () => {
		render(<Button>Click me</Button>);
		expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
	});

	it("calls onClick when clicked", async () => {
		const handleClick = vi.fn();
		render(<Button onClick={handleClick}>Go</Button>);
		await userEvent.click(screen.getByRole("button"));
		expect(handleClick).toHaveBeenCalledOnce();
	});

	it("does not call onClick when disabled", async () => {
		const handleClick = vi.fn();
		render(
			<Button disabled onClick={handleClick}>
        Go
			</Button>
		);
		await userEvent.click(screen.getByRole("button"));
		expect(handleClick).not.toHaveBeenCalled();
	});

	it("applies active styling when active=true", () => {
		render(<Button active>1</Button>);
		expect(screen.getByRole("button")).toHaveClass("bg-blue-600");
	});

	it("applies default (inactive) styling otherwise", () => {
		render(<Button>1</Button>);
		expect(screen.getByRole("button")).toHaveClass("bg-white");
	});
});
