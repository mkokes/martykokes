import { render, screen } from "@testing-library/react";
import { routingCloudGroups } from "../data/workflow";
import ModelRoutingDiagram from "./ModelRoutingDiagram";

describe("ModelRoutingDiagram", () => {
  it("describes the routing topology for screen readers", () => {
    render(<ModelRoutingDiagram />);
    expect(screen.getByRole("img")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("m4000-llm"),
    );
  });

  it("renders all tailnet hosts, inference targets, and cloud bot groups", () => {
    render(<ModelRoutingDiagram />);
    expect(screen.getByText(/pixel-10-pro/)).toBeInTheDocument();
    expect(screen.getByText(/marty-gaming-pc/)).toBeInTheDocument();
    expect(screen.getByText(/m4000-llm · 100\.124\.111\.17/)).toBeInTheDocument();
    expect(screen.getByText("OpenRouter")).toBeInTheDocument();
    expect(screen.getByText("llama.cpp (llama-server)")).toBeInTheDocument();
    expect(screen.getByText("Local Ollama")).toBeInTheDocument();
    expect(screen.getByText("Langfuse")).toBeInTheDocument();
    expect(screen.getByText("Trial active: Rev & Cody")).toBeInTheDocument();

    for (const group of routingCloudGroups) {
      expect(screen.getByText(group.bots)).toBeInTheDocument();
      expect(screen.getAllByText(group.model).length).toBeGreaterThan(0);
    }
  });

  it("explains the legend", () => {
    render(<ModelRoutingDiagram />);
    expect(screen.getByText("Host / service")).toBeInTheDocument();
    expect(screen.getByText("Active trial (Rev & Cody)")).toBeInTheDocument();
    expect(screen.getByText("Primary route / Broadcast")).toBeInTheDocument();
    expect(screen.getByText("Fallback hop")).toBeInTheDocument();
  });
});
