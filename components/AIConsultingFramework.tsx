"use client";
import { useState } from "react";

export default function AIConsultingFramework() {
  return (
    <div
      style={{
        fontFamily: "'Söhne', 'Helvetica Neue', Helvetica, sans-serif",
        background: "#FAFAF8",
        minHeight: "100vh",
        padding: "32px 20px",
        color: "#1a1a1a",
      }}
    >
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1
            style={{
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0 0 6px",
              color: "#1a1a1a",
            }}
          >
            Enterprise AI Framework
          </h1>
          <p
            style={{
              fontSize: 13,
              color: "#6b6b6b",
              margin: 0,
              fontWeight: 400,
            }}
          >
            A structured approach to AI strategy, delivery, and governance
          </p>
        </div>

        {/* STRATEGY */}
        <FrameworkSection colour="#2C3E6B" title="AI Strategy" desc="Defining the organisation's AI direction, platform choices, investment priorities, and strategic risk position">
          <PillGrid
            colour="#2C3E6B"
            items={[
              "AI Landscape Assessment",
              "Use Case Identification & Prioritisation",
              "Platform & Vendor Selection",
              "Investment & Capability Planning",
              "Strategic Risk Assessment",
            ]}
          />
        </FrameworkSection>

        {/* OPERATING MODEL + TRAINING */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginTop: 12,
          }}
        >
          <FrameworkSection
            colour="#3D6B5E"
            title="Operating Model"
            desc="Establishing ownership, demand management, vendor relationships, comms and engagement, and governance integration"
          >
            <PillGrid
              colour="#3D6B5E"
              items={[
                "Ownership & Accountability",
                "Demand Management",
                "Vendor & Partner Management",
                "Comms & Stakeholder Engagement",
                "Governance Integration",
              ]}
            />
          </FrameworkSection>

          <FrameworkSection
            colour="#5E6B3D"
            title="Training"
            desc="Building AI literacy, decision-making capability, and practical skills across all organisational levels"
          >
            <PillGrid
              colour="#5E6B3D"
              items={[
                "Board & Executive Education",
                "Management Decision-Making",
                "Power User & Builder Skills",
                "General Workforce Adoption",
                "Specialist Capability (IT, Compliance, Data)",
              ]}
            />
          </FrameworkSection>
        </div>

        {/* DELIVERY */}
        <div style={{ marginTop: 12 }}>
          <FrameworkSection
            colour="#5A4A7A"
            title="Delivery"
            desc="Designing, building, configuring, integrating, and testing AI capabilities aligned to the four control patterns"
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: 8,
                marginTop: 10,
              }}
            >
              <PatternCard
                colour="#5A4A7A"
                id="Pattern 1"
                name="Assistants"
                items={[
                  "Connector setup & configuration",
                  "Grounding on enterprise data",
                  "Permission mapping",
                  "Index configuration",
                ]}
              />
              <PatternCard
                colour="#5A4A7A"
                id="Pattern 2"
                name="Workflow AI"
                items={[
                  "Process mapping & design",
                  "AI-enhanced automation build",
                  "Trigger & orchestration design",
                  "Workflow testing",
                ]}
              />
              <PatternCard
                colour="#5A4A7A"
                id="Pattern 3a"
                name="Personal Agents"
                items={[
                  "Tool selection & rollout",
                  "Plugin configuration",
                  "Organisational controls",
                  "User guidance & acceptable use",
                ]}
              />
              <PatternCard
                colour="#5A4A7A"
                id="Pattern 3b"
                name="Enterprise Agents"
                items={[
                  "Agent design & platform selection",
                  "Knowledge grounding",
                  "Identity & permission config",
                  "Integration, testing & evaluation",
                ]}
              />
              <PatternCard
                colour="#5A4A7A"
                id="Pattern 4"
                name="Autonomous Systems"
                items={[
                  "Future-state architecture",
                  "Agent identity frameworks",
                  "Policy engine design",
                  "Monitoring pipeline design",
                ]}
              />
            </div>
          </FrameworkSection>
        </div>

        {/* DATA READINESS */}
        <div style={{ marginTop: 12 }}>
          <FrameworkSection
            colour="#7A5A3D"
            title="Data Readiness"
            desc="Uplifting structured and unstructured data to meet the requirements of emerging AI use cases"
          >
            <PillGrid
              colour="#7A5A3D"
              items={[
                "Use-Case-Driven Data Scoping",
                "Data Quality Assessment & Remediation",
                "Data Architecture & Accessibility",
                "Classification & Sensitivity Mapping",
                "Integration & Preparation",
              ]}
            />
          </FrameworkSection>
        </div>

        {/* GOVERNANCE */}
        <div style={{ marginTop: 12 }}>
          <FrameworkSection
            colour="#6B3D3D"
            title="AI Governance"
            desc="Ensuring AI systems are safe, compliant, performing, and delivering value — aligned to the NIST AI Risk Management Framework"
            badge="NIST AI RMF"
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 8,
                marginTop: 10,
              }}
            >
              <NistCard
                colour="#4A6FA5"
                name="Govern"
                subtitle="Foundations & Culture"
                items={[
                  "Policies & principles",
                  "Roles & accountability",
                  "Risk tolerance",
                  "AI system inventory",
                  "Third-party & supply chain",
                  "Organisational culture",
                ]}
              />
              <NistCard
                colour="#5B8C5A"
                name="Map"
                subtitle="Context & Risk Assessment"
                items={[
                  "Purpose & scope documentation",
                  "Stakeholder impact analysis",
                  "Legal & regulatory mapping",
                  "Risk identification",
                  "Go / no-go determination",
                ]}
              />
              <NistCard
                colour="#B8962E"
                name="Measure"
                subtitle="Monitoring & Evaluation"
                items={[
                  "Performance measurement",
                  "Fairness & bias evaluation",
                  "Security & resilience testing",
                  "Cost & value tracking",
                  "Drift & degradation detection",
                ]}
              />
              <NistCard
                colour="#A0522D"
                name="Manage"
                subtitle="Response & Improvement"
                items={[
                  "Incident response & escalation",
                  "Remediation & recovery",
                  "Decommissioning procedures",
                  "Continuous improvement",
                  "Stakeholder feedback loops",
                ]}
              />
            </div>

            {/* Governance Focus Areas */}
            <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #e8e8e6" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#6B3D3D", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 8 }}>
                Governance Focus Areas
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center" }}>
                {[
                  "Legal & Regulatory Compliance",
                  "Ethics & Transparency",
                  "Security & Data Protection",
                  "Performance & Reliability",
                  "Third-Party & Supply Chain",
                  "Cost & Value",
                ].map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: 11,
                      padding: "5px 12px",
                      borderRadius: 6,
                      background: "#6B3D3D0C",
                      color: "#1a1a1a",
                      fontWeight: 500,
                      border: "1px solid #6B3D3D1A",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: 10, color: "#999", marginTop: 8, fontStyle: "italic" }}>
                Privacy spans Legal & Regulatory Compliance, Ethics & Transparency, and Security & Data Protection
              </div>
            </div>
          </FrameworkSection>
        </div>

        {/* Flow note */}
        <div
          style={{
            textAlign: "center",
            marginTop: 20,
            padding: "14px 20px",
            background: "#f0f0ee",
            borderRadius: 10,
            border: "1px solid #e0e0dc",
          }}
        >
          <div style={{ fontSize: 11, color: "#6b6b6b", lineHeight: 1.6 }}>
            <span style={{ fontWeight: 600, color: "#1a1a1a" }}>
              Feedback loops connect all layers.
            </span>{" "}
            Governance measurement feeds back into Strategy. Delivery outcomes
            inform Operating Model adjustments. Data Readiness enables Delivery.
            Training sustains everything.
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 10,
            color: "#aaa",
          }}
        >
          Built on the Four Control Patterns of Enterprise AI · NIST AI RMF
          aligned · DRAFT v0.1
        </div>
      </div>
    </div>
  );
}

function FrameworkSection({ children, colour, title, desc, badge }: { children: React.ReactNode; colour: string; title: string; desc: string; badge?: string }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 10,
        padding: "16px 20px 18px",
        borderTop: `4px solid ${colour}`,
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        border: "1px solid #e8e8e6",
        borderTopWidth: 4,
        borderTopColor: colour,
        textAlign: "center",
      }}
    >
      <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 700,
            margin: 0,
            color: colour,
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </h2>
        {badge && (
          <span
            style={{
              fontSize: 9,
              fontWeight: 700,
              background: colour + "14",
              color: colour,
              padding: "2px 8px",
              borderRadius: 4,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <p
        style={{
          fontSize: 12,
          color: "#777",
          margin: "5px auto 0",
          maxWidth: 600,
          lineHeight: 1.5,
        }}
      >
        {desc}
      </p>
      {children}
    </div>
  );
}

function PillGrid({ items, colour }: { items: string[]; colour: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 6,
        marginTop: 12,
        justifyContent: "center",
      }}
    >
      {items.map((item) => (
        <span
          key={item}
          style={{
            fontSize: 11,
            padding: "5px 12px",
            borderRadius: 6,
            background: colour + "0C",
            color: "#1a1a1a",
            fontWeight: 500,
            border: `1px solid ${colour}1A`,
          }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function PatternCard({ colour, id, name, items }: { colour: string; id: string; name: string; items: string[] }) {
  return (
    <div
      style={{
        background: colour + "08",
        borderRadius: 8,
        padding: "12px 10px 14px",
        textAlign: "center",
        border: `1px solid ${colour}18`,
      }}
    >
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          color: colour,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          marginBottom: 2,
        }}
      >
        {id}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: "#1a1a1a",
          marginBottom: 8,
        }}
      >
        {name}
      </div>
      <div style={{ textAlign: "left" }}>
        {items.map((item: string, i: number) => (
          <div
            key={item}
            style={{
              fontSize: 10,
              color: "#555",
              lineHeight: 1.4,
              padding: "3px 0",
              borderBottom: i < items.length - 1 ? "1px solid #eee" : "none",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function NistCard({ colour, name, subtitle, items }: { colour: string; name: string; subtitle: string; items: string[] }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        padding: "12px 10px 14px",
        textAlign: "center",
        borderTop: `4px solid ${colour}`,
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: colour,
          marginBottom: 1,
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontSize: 10,
          fontWeight: 600,
          color: "#999",
          letterSpacing: "0.02em",
          marginBottom: 8,
        }}
      >
        {subtitle}
      </div>
      <div style={{ textAlign: "left" }}>
        {items.map((item: string, i: number) => (
          <div
            key={item}
            style={{
              fontSize: 10,
              color: "#555",
              lineHeight: 1.4,
              padding: "3px 0",
              borderBottom: i < items.length - 1 ? "1px solid #f0f0ee" : "none",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
