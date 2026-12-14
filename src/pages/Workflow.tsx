import { Card, Typography } from "antd";
import Section from "../components/Section";
import CardGrid from "../components/CardGrid";
import InteractiveCard from "../components/InteractiveCard";
import WorkflowDiagram from "../components/WorkflowDiagram";
import tailnetRig from "../assets/workflow/tailnet-rig.png";
import tailnetRigDark from "../assets/workflow/tailnet-rig-dark.png";
import {
  crew,
  crewIntro,
  decisions,
  gates,
  stages,
  workflowHero,
  workflowOutro,
  workflowWikiNote,
} from "../data/workflow";

export default function Workflow() {
  return (
    <>
      <header className="wf-hero">
        <p className="wf-eyebrow">{workflowHero.eyebrow}</p>
        <Typography.Title level={1}>How I build with a crew of agents</Typography.Title>
        <Typography.Paragraph className="wf-thesis">{workflowHero.thesis}</Typography.Paragraph>
        <ul className="wf-proof">
          {workflowHero.proof.map((item, index) => (
            <li
              key={item}
              className={index === 0 ? "wf-proof-pill wf-proof-pill--accent" : "wf-proof-pill"}
            >
              <span className="wf-proof-dot" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </header>

      <Section labelledBy="the-crew">
        <Typography.Title level={2} id="the-crew">
          Meet the crew
        </Typography.Title>
        <p className="section-intro">{crewIntro}</p>
        <CardGrid
          items={crew}
          getKey={(m) => m.name}
          sm={12}
          lg={8}
          render={(m) => (
            <InteractiveCard>
              <Card className="soft-card lift" style={{ height: "100%" }}>
                <Card.Meta
                  avatar={
                    <img className="crew-avatar" src={m.avatar} alt="" width={44} height={44} />
                  }
                  title={
                    <>
                      {m.name}
                      <Typography.Text type="secondary" className="crew-role">
                        {m.role}
                      </Typography.Text>
                    </>
                  }
                  description={
                    <>
                      <Typography.Text className="crew-model">{m.model}</Typography.Text>
                      <br />
                      {m.description}
                    </>
                  }
                />
              </Card>
            </InteractiveCard>
          )}
        />
      </Section>

      <Section labelledBy="the-pipeline">
        <Typography.Title level={2} id="the-pipeline">
          The pipeline
        </Typography.Title>
        <figure className="workflow-figure">
          <WorkflowDiagram />
          <figcaption>
            One ticket's full journey. Dashed arrows are rework: a rejected plan returns to the
            planner, and QA defects and audit findings return to the implementer.
          </figcaption>
        </figure>
        <ol className="workflow-steps">
          {stages.map((s) => (
            <li key={s.step}>
              <Typography.Text strong>
                {s.title}
                <Typography.Text type="secondary"> — {s.owner}</Typography.Text>
              </Typography.Text>
              <Typography.Paragraph className="stage-text">{s.text}</Typography.Paragraph>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="in-the-loop">
        <Typography.Title level={2} id="in-the-loop">
          Where I stay in the loop
        </Typography.Title>
        <p className="section-intro">
          The agents run almost everything, because almost everything is verifiable. The decisions
          that can't be verified by a test stay mine:
        </p>
        {gates.map((g) => (
          <Card key={g.title} className="soft-card workflow-gate">
            <Card.Meta title={g.title} description={g.text} />
          </Card>
        ))}
      </Section>

      <Section labelledBy="model-choices">
        <Typography.Title level={2} id="model-choices">
          Why the models differ
        </Typography.Title>
        <figure className="workflow-figure">
          {/* Decorative: the figcaption below is the text equivalent, and two images
              with the same alt would be announced twice. */}
          <div className="workflow-canvas">
            <img
              className="workflow-raster workflow-raster-light"
              src={tailnetRig}
              width={960}
              height={400}
              alt=""
            />
            <img
              className="workflow-raster workflow-raster-dark"
              src={tailnetRigDark}
              width={960}
              height={400}
              alt=""
              aria-hidden="true"
            />
          </div>
          <figcaption>
            Nothing is exposed to the internet. The phone runs the Hermes web client and reaches the
            workstation over the Tailscale tailnet (WireGuard), over HTTPS. The workstation runs the
            gateway and eight agent profiles. It asks the model server for local inference —
            llama.cpp serving Qwen 2.5 7B — and calls OpenRouter on the internet for cloud models.
            OpenRouter broadcasts a copy of every call to Langfuse for traces and cost. Dashed lines
            are copies of a call, not a call of their own.
          </figcaption>
        </figure>
        {decisions.map((d) => (
          <Card key={d.title} className="soft-card workflow-gate">
            <Card.Meta title={d.title} description={d.text} />
          </Card>
        ))}
      </Section>

      <Section labelledBy="when-it-breaks">
        <Typography.Title level={2} id="when-it-breaks">
          When it breaks
        </Typography.Title>
        {workflowOutro.map((p) => (
          <Typography.Paragraph key={p} className="lead">
            {p}
          </Typography.Paragraph>
        ))}
        <p className="wf-wiki-note">{workflowWikiNote}</p>
      </Section>
    </>
  );
}
