import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "../../elements/Select";

describe("Select", () => {
	it("renders its option children", () => {
		render(
			<Select>
				<option value="a">A</option>
				<option value="b">B</option>
			</Select>
		);
		expect(screen.getByRole("combobox")).toBeInTheDocument();
		expect(screen.getByRole("option", { name: "A" })).toBeInTheDocument();
		expect(screen.getByRole("option", { name: "B" })).toBeInTheDocument();
	});

	it("reflects the controlled value prop", () => {
		render(
			<Select value="b" onChange={() => {}}>
				<option value="a">A</option>
				<option value="b">B</option>
			</Select>
		);
		expect(screen.getByRole("combobox")).toHaveValue("b");
	});

	it("fires onChange when the selection changes", async () => {
		const handleChange = vi.fn();
		render(
			<Select defaultValue="a" onChange={handleChange}>
				<option value="a">A</option>
				<option value="b">B</option>
			</Select>
		);
		await userEvent.selectOptions(screen.getByRole("combobox"), "b");
		expect(handleChange).toHaveBeenCalled();
	});
});
