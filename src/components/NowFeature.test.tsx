import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { now, type NowProject } from "../data/projects";
import NowFeature from "./NowFeature";

function renderNow(projects?: NowProject[]) {
  return render(
    <MemoryRouter>
      <NowFeature projects={projects} />
    </MemoryRouter>,
  );
}

describe("NowFeature", () => {
  it("features the current projects with their stories and tech", () => {
    renderNow();
    const section = screen.getByRole("region", { name: "What I'm working on now" });
    for (const project of now) {
      expect(
        within(section).getByRole("heading", { level: 3, name: new RegExp(project.name) }),
      ).toBeInTheDocument();
      expect(within(section).getByText(project.status)).toBeInTheDocument();
      expect(within(section).getByText(project.tagline)).toBeInTheDocument();
      for (const p of project.story) {
        expect(within(section).getByText(p)).toBeInTheDocument();
      }
      for (const t of project.tech) {
        expect(within(section).getByText(t)).toBeInTheDocument();
      }
    }
  });

  it("lists what's done and what's next for each project", () => {
    renderNow();
    for (const project of now) {
      const done = screen.getByRole("list", { name: `${project.name} done` });
      const next = screen.getByRole("list", { name: `${project.name} up next` });
      expect(
        within(done)
          .getAllByRole("listitem")
          .map((li) => li.textContent?.trim()),
      ).toEqual(project.done);
      expect(
        within(next)
          .getAllByRole("listitem")
          .map((li) => li.textContent?.trim()),
      ).toEqual(project.next);
    }
  });

  it("links to live sites where present, repos, and the projects page", () => {
    renderNow();
    const siteLinks = screen.queryAllByRole("link", { name: /Visit site/ });
    const projectsWithUrls = now.filter((p) => p.url);
    expect(siteLinks).toHaveLength(projectsWithUrls.length);
    for (const [i, project] of projectsWithUrls.entries()) {
      expect(siteLinks[i]).toHaveAttribute("href", project.url);
      expect(siteLinks[i]).toHaveAttribute("target", "_blank");
      expect(siteLinks[i]).toHaveAttribute("rel", "noopener noreferrer");
    }
    for (const project of now) {
      for (const r of project.repos) {
        const link = screen.getByRole("link", { name: new RegExp(`${r.label} repo`) });
        expect(link).toHaveAttribute("href", r.url);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      }
    }
    expect(screen.getByRole("link", { name: /See all projects/ })).toHaveAttribute(
      "href",
      "/projects",
    );
  });

  it("shows no Visit site link when the featured project has no url", () => {
    renderNow();
    expect(screen.queryByRole("link", { name: /Visit site/ })).not.toBeInTheDocument();
  });

  it("shows a Visit site link when the featured project has a url", () => {
    renderNow([{ ...now[0], url: "https://example.com" }]);
    const link = screen.getByRole("link", { name: /Visit site/ });
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders the project logo in place of the icon badge when logo is set", () => {
    const { container } = renderNow([{ ...now[0], logo: "/laserbeakd-logo.svg" }]);
    const logo = container.querySelector("img.now-logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/laserbeakd-logo.svg");
    expect(logo).toHaveAttribute("alt", "");
    expect(container.querySelector(".icon-badge")).not.toBeInTheDocument();
  });

  it("falls back to the icon badge when logo is absent", () => {
    const { logo: _logo, ...withoutLogo } = now[0];
    const { container } = renderNow([withoutLogo]);
    const badge = container.querySelector(".icon-badge");
    expect(badge).toBeInTheDocument();
    expect(badge?.querySelector("svg")).toBeInTheDocument();
    expect(container.querySelector("img.now-logo")).not.toBeInTheDocument();
  });
});
