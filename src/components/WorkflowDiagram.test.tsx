import { render, screen } from "@testing-library/react";
import { diagramLanes, diagramNodes } from "../data/workflow";
import WorkflowDiagram from "./WorkflowDiagram";

describe("WorkflowDiagram", () => {
  it("describes the diagram for screen readers", () => {
    render(<WorkflowDiagram />);
    expect(screen.getByRole("img")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("Swimlane diagram"),
    );
  });

  it("names every lane and draws every node", () => {
    render(<WorkflowDiagram />);
    for (const lane of diagramLanes) {
      expect(screen.getByText(lane.name.split(" ")[0])).toBeInTheDocument();
    }
    for (const node of diagramNodes) {
      expect(screen.getByText(node.title)).toBeInTheDocument();
      expect(screen.getByText(node.sub)).toBeInTheDocument();
    }
  });

  it("explains the legend", () => {
    render(<WorkflowDiagram />);
    expect(screen.getByText("Bot step")).toBeInTheDocument();
    expect(screen.getByText("Human gate")).toBeInTheDocument();
    expect(screen.getByText("Handoff to next owner")).toBeInTheDocument();
    expect(screen.getByText("Rework — returned to owner")).toBeInTheDocument();
  });
});
