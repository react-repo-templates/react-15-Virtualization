import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { generateUsers } from "../utils/data";
import Home from "../page";
import { act } from "react";

jest.mock("../utils/data", () => ({
  generateUsers: jest.fn(),
}));

describe("Home Component", () => {
  beforeEach(async () => {
    const mockUsers = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
    }));
    generateUsers.mockReturnValue(mockUsers);
    await act(async () => {
      render(<Home />);
    });
  });

  it("calls generateUsers when rendering Home", () => {
    expect(generateUsers).toHaveBeenCalled();
  });

  it("renders the header in Home component correctly", () => {
    expect(
      screen.getByText("User List with Virtualization")
    ).toBeInTheDocument();
  });

  it("renders search field", () => {
    const input = screen.getByPlaceholderText("Search by name...");
    expect(input).toBeInTheDocument();
  });

  it("renders 'items per page' select with default value 5", () => {
    const perPageSelect = screen.getByRole("combobox", {
      name: /items per page:/i,
    });
    expect(perPageSelect).toBeInTheDocument();
    expect(perPageSelect).toHaveValue("5");
  });

  it("renders user names and emails", async () => {
    expect(await screen.findByText("User 1")).toBeInTheDocument();
    expect(screen.getByText("user1@example.com")).toBeInTheDocument();
  });

  it("renders not full list of users by default", async () => {
    const userRows = await screen.findAllByText(/User \d+/i);
    expect(userRows.length).toBeLessThan(100);
  });

  it("renders at least as many items as the selected itemsPerPage", async () => {
    const perPageSelect = screen.getByLabelText("Items per page:");
    await userEvent.selectOptions(perPageSelect, "8");
    const userRows = await screen.findAllByText(/User \d+/i);
    expect(userRows.length).toBeGreaterThanOrEqual(8);
  });

  it("renders at least the first items after perPage is set to 3", async () => {
    const select = screen.getByLabelText("Items per page:");
    await userEvent.selectOptions(select, "3");
    expect(screen.getByText("User 1")).toBeInTheDocument();
    expect(screen.getByText("User 2")).toBeInTheDocument();
    expect(screen.getByText("User 3")).toBeInTheDocument();
    expect(screen.getByText("user1@example.com")).toBeInTheDocument();
    expect(screen.getByText("user2@example.com")).toBeInTheDocument();
    expect(screen.getByText("user3@example.com")).toBeInTheDocument();
  });

  it("shows the matching user name and email when search is performed", async () => {
    const input = screen.getByPlaceholderText("Search by name...");
    await userEvent.type(input, "User 50");
    expect(await screen.findByText("User 50")).toBeInTheDocument();
    expect(screen.getByText("user50@example.com")).toBeInTheDocument();
  });

  it("scrolls to the matching user when search value was changed", async () => {
    const input = screen.getByPlaceholderText("Search by name...");
    await userEvent.type(input, "User 10");
    expect(await screen.findByText("User 10")).toBeInTheDocument();
    expect(screen.getByText("user10@example.com")).toBeInTheDocument();
    await userEvent.clear(input);
    await userEvent.type(input, "User 50");
    expect(await screen.findByText("User 50")).toBeInTheDocument();
    expect(screen.getByText("user50@example.com")).toBeInTheDocument();
    expect(screen.queryByText("User 10")).not.toBeInTheDocument();
  });
});
