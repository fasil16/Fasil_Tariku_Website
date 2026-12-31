import { ImageResponse } from "next/og";
import {
  engineeringProjects,
  getEngineeringProjectBySlug,
} from "@/data/engineeringProjects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getEngineeringProjectBySlug(slug);

  const index = project?.index ?? "01";
  const title = project?.title ?? "Engineering Case Study";
  const label = project?.statusBadge ?? project?.accent.label ?? "R&D Prototype";
  const tags = (project?.domainTags ?? ["Hardware Prototype"]).slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0E1116",
          color: "#F3F5F7",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 20,
              letterSpacing: "0.14em",
              color: "#2DD4BF",
              textTransform: "uppercase",
            }}
          >
            <span>Project {index} / 0{engineeringProjects.length}</span>
            <span style={{ color: "#94A3B8" }}>·</span>
            <span style={{ color: "#F59E0B" }}>{label}</span>
          </div>
          <div style={{ fontSize: 18, color: "#94A3B8" }}>Fasil Tariku Wondafrash</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "1000px" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.06, letterSpacing: "-0.03em" }}>
            {title}
          </div>
          <div style={{ fontSize: 24, color: "#94A3B8" }}>
            Functional Engineering Prototype · 9-Section Technical Case Study
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            borderTop: "1px solid #232A35",
            paddingTop: "28px",
          }}
        >
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                border: tag.toLowerCase().includes("experimental")
                  ? "1px solid #F59E0B"
                  : "1px solid #2DD4BF",
                color: tag.toLowerCase().includes("experimental") ? "#F59E0B" : "#2DD4BF",
                borderRadius: 99,
                padding: "10px 20px",
                fontSize: 18,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
