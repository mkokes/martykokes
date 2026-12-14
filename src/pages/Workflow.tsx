import { Card, Typography } from "antd";
import Section from "../components/Section";
import CardGrid from "../components/CardGrid";
import InteractiveCard from "../components/InteractiveCard";
import ModelRoutingDiagram from "../components/ModelRoutingDiagram";
import WorkflowDiagram from "../components/WorkflowDiagram";
import { crew, decisions, gates, stages, workflowIntro, workflowOutro } from "../data/workflow";

export default function Workflow() {
  return (
    <>
      <Typography.Title level={1}>How I build with a crew of agents</Typography.Title>
      {workflowIntro.map((p) => (
        <Typography.Paragraph key={p} className="lead">
          {p}
        </Typography.Paragraph>
      ))}

      <Section labelledBy="the-crew">
        <Typography.Title level={2} id="the-crew">
          Meet the crew
        </Typography.Title>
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
          <ModelRoutingDiagram />
          <figcaption>
            How requests route across the tailnet: seven cloud-primary bots hit OpenRouter first and
            fail over through the Server to local Ollama; Sideshow runs that chain in reverse.
            OpenRouter's Broadcast sends every model call to Langfuse, so the traces cover the whole
            fleet rather than one agent.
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
      </Section>
    </>
  );
}
