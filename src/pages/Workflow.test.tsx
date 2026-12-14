import { render, screen, within } from "@testing-library/react";
import {
  crew,
  crewIntro,
  decisions,
  gates,
  stages,
  tailnetDiagramCaption,
  workflowHero,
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
    // The crew intro must appear exactly once: the whole point of moving it was that the
    // page was opening twice. getByText alone would pass even if it rendered twice.
    expect(screen.getAllByText(crewIntro)).toHaveLength(1);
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
    // The "the other five" count bug (crew of 8) must not come back, and the replacement
    // phrasing must actually be on the page rather than only in the data.
    expect(within(section).getByText(/the rest of the crew/)).toBeInTheDocument();
    expect(within(section).queryByText(/the other five/)).not.toBeInTheDocument();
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
    // The diagram ships as two decorative rasters (light + dark). Neither carries an alt,
    // so no image is exposed and the figcaption is the only text alternative — restoring
    // an alt or dropping the caption breaks one of these two assertions.
    expect(within(section).getByText(tailnetDiagramCaption)).toBeInTheDocument();
    expect(within(section).queryAllByRole("img")).toHaveLength(0);
    expect(section.querySelectorAll("img")).toHaveLength(2);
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
