import { Card, Space, Typography } from "antd";
import {
  CheckCircleFilled,
  CloudServerOutlined,
  ExportOutlined,
  GithubOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import { now, type NowProject } from "../data/projects";
import Section from "./Section";
import Pills from "./Pills";

export default function NowFeature({ projects = now }: { projects?: NowProject[] } = {}) {
  return (
    <Section labelledBy="now">
      <Typography.Title level={2} id="now">
        What I'm working on now
      </Typography.Title>
      {projects.map((project) => (
        <Card key={project.name} className="soft-card now-card">
          <div className="now-head">
            {project.logo ? (
              <img className="now-logo" alt="" src={project.logo} />
            ) : (
              <span className="icon-badge">
                <CloudServerOutlined />
              </span>
            )}
            <div>
              <Typography.Title level={3} style={{ margin: 0 }}>
                {project.name} <span className="pill now-status">{project.status}</span>
              </Typography.Title>
              <Typography.Text type="secondary">{project.tagline}</Typography.Text>
            </div>
          </div>
          {project.story.map((p) => (
            <Typography.Paragraph key={p}>{p}</Typography.Paragraph>
          ))}
          <Pills items={project.tech} label={`${project.name} tech`} />
          <div className="now-progress">
            <div>
              <Typography.Text className="skill-group-label">Done</Typography.Text>
              <ul className="now-list" aria-label={`${project.name} done`}>
                {project.done.map((d) => (
                  <li key={d}>
                    <CheckCircleFilled className="now-done" /> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Typography.Text className="skill-group-label">Up next</Typography.Text>
              <ul className="now-list" aria-label={`${project.name} up next`}>
                {project.next.map((n) => (
                  <li key={n}>
                    <span className="now-todo" aria-hidden="true" /> {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Space size="large" wrap className="project-links">
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                <ExportOutlined /> Visit site
              </a>
            )}
            {project.repos.map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer">
                <GithubOutlined /> {r.label} repo
              </a>
            ))}
          </Space>
        </Card>
      ))}
      <div className="section-more">
        <Link to="/projects">
          See all projects <RightOutlined />
        </Link>
      </div>
    </Section>
  );
}
