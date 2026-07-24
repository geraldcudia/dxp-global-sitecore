import React from "react";
import { render, screen } from "@testing-library/react";
import { UserContextProvider, useUserContext } from "../UserContext";

const TestComponent = () => {
  const user = useUserContext();
  if (!user) {
    return <div data-testid="user-status">Anonymous</div>;
  }
  return (
    <div>
      <div data-testid="user-status">Logged In</div>
      <div data-testid="user-name">{user.name}</div>
    </div>
  );
};

describe("UserContext", () => {
  it("defaults context value to null", () => {
    render(
      <UserContextProvider>
        <TestComponent />
      </UserContextProvider>,
    );
    expect(screen.getByTestId("user-status")).toHaveTextContent("Anonymous");
  });

  it("provides correct user profile context value", () => {
    const profile = { id: "123", name: "John Doe" };
    render(
      <UserContextProvider profile={profile}>
        <TestComponent />
      </UserContextProvider>,
    );
    expect(screen.getByTestId("user-status")).toHaveTextContent("Logged In");
    expect(screen.getByTestId("user-name")).toHaveTextContent("John Doe");
  });
});
