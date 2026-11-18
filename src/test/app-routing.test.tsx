import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Index } from "@/routes/index";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("opens Profile and switches between customer and vendor modes", () => {
    render(<Index />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "Skip" }));

    fireEvent.click(screen.getByRole("button", { name: "Profile for Amaka D." }));
    expect(screen.getByRole("heading", { name: "Profile" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Switch to vendor" }));
    expect(screen.getByRole("heading", { name: "Your vendor workspace" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Return to customer experience" }));
    expect(screen.getByRole("button", { name: "Profile for Amaka D." })).toBeInTheDocument();
  });
});
