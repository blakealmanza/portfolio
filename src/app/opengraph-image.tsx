import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { projects } from "@/content/projects";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontPath = (file: string) => join(process.cwd(), "src/app/fonts", file);

export default async function OpenGraphImage() {
  const [medium, semiBold] = await Promise.all([
    readFile(fontPath("HostGrotesk-Medium.ttf")),
    readFile(fontPath("HostGrotesk-SemiBold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#ffffff",
          color: "#0f0f10",
          fontFamily: "Host Grotesk",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1 }}>{site.name}</div>
          <div style={{ marginTop: 20, fontSize: 40, fontWeight: 500, color: "#4b4b50", letterSpacing: "-0.02em" }}>
            {site.role}
          </div>
        </div>

        {/* One tile per project, in its homepage colour. */}
        <div style={{ display: "flex", gap: 14 }}>
          {projects.map((project) => (
            <div
              key={project.slug}
              style={{
                flex: 1,
                height: 150,
                borderRadius: 16,
                background: project.theme.bg,
              }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Host Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Host Grotesk", data: semiBold, weight: 600, style: "normal" },
      ],
    },
  );
}
