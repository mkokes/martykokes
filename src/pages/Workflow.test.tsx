import { render, screen, within } from "@testing-library/react";
import {
  crew,
  decisions,
  gates,
  stages,
  workflowHero,
  workflowIntro,
  workflowOutro,
  workflowWikiNote,
} from "../data/workflow";
import Workflow from "./Workflow";

describe("Workflow", () => {
  it("shows the hero with its thesis and proof strip", () => {
    render(<Workflow />);
    expect(
      screen.getByRole("heading", { level: 1, name: "How I build with a crew of agents" }),
    ).toBeInTheDocument();
    expect(screen.getByText(workflowHero.eyebrow)).toBeInTheDocument();
    expect(screen.getByText(workflowHero.thesis)).toBeInTheDocument();
    for (const proof of workflowHero.proof) {
      expect(screen.getByText(proof)).toBeInTheDocument();
    }
    for (const p of workflowIntro) {
      expect(screen.getByText(p)).toBeInTheDocument();
    }
  });

  it("shows a card for every crew member", () => {
    render(<Workflow />);
    const section = screen.getByRole("region", { name: "Meet the crew" });
    for (const m of crew) {
      expect(within(section).getByText(m.name)).toBeInTheDocument();
      expect(within(section).getByText(m.role)).toBeInTheDocument();
      // Models repeat across roles (Sauron and Scout both run DeepSeek V4.1 Flash), so assert
      // presence, not uniqueness.
      expect(within(section).getAllByText(m.model).length).toBeGreaterThan(0);
      expect(within(section).getByText(m.description)).toBeInTheDocument();
    }
  });

  it("shows the pipeline diagram and every stage", () => {
    render(<Workflow />);
    const section = screen.getByRole("region", { name: "The pipeline" });
    const diagram = within(section).getByRole("img");
    expect(diagram).toHaveAttribute("aria-label", expect.stringContaining("Swimlane diagram"));
    const steps = within(section).getAllByRole("listitem");
    expect(steps).toHaveLength(stages.length);
    for (const s of stages) {
      expect(within(section).getByText(s.text)).toBeInTheDocument();
    }
  });

  it("shows every human gate", () => {
    render(<Workflow />);
    const section = screen.getByRole("region", { name: "Where I stay in the loop" });
    for (const g of gates) {
      expect(within(section).getByText(g.title)).toBeInTheDocument();
      expect(within(section).getByText(g.text)).toBeInTheDocument();
    }
  });

  it("explains the model decisions and the tailnet architecture diagram", () => {
    render(<Workflow />);
    const section = screen.getByRole("region", { name: "Why the models differ" });
    const diagram = within(section).getByRole("img");
    expect(diagram).toHaveAttribute("alt", expect.stringContaining("Tailscale tailnet"));
    for (const d of decisions) {
      expect(within(section).getByText(d.title)).toBeInTheDocument();
      expect(within(section).getByText(d.text)).toBeInTheDocument();
    }
  });

  it("closes with the outage story and the runbook note", () => {
    render(<Workflow />);
    const section = screen.getByRole("region", { name: "When it breaks" });
    expect(screen.getByRole("heading", { level: 2, name: "When it breaks" })).toBeInTheDocument();
    for (const p of workflowOutro) {
      expect(within(section).getByText(p)).toBeInTheDocument();
    }
    expect(within(section).getByText(workflowWikiNote)).toBeInTheDocument();
  });
});
