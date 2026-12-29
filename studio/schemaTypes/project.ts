import { CaseIcon } from "@sanity/icons/Case";
import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: CaseIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title", maxLength: 80 }, validation: (r) => r.required() }),
    defineField({
      name: "category", title: "Type of work", type: "string", validation: (r) => r.required(),
      options: { list: [
        { title: "AI governance", value: "governance" },
        { title: "Evaluation and strategy", value: "evaluation" },
        { title: "Data and modeling", value: "data" },
        { title: "Training and programs", value: "training" },
      ], layout: "radio" },
    }),
    defineField({ name: "client", type: "string", description: "Get the client's permission before naming them.", validation: (r) => r.required() }),
    defineField({ name: "country", type: "string", validation: (r) => r.required() }),
    defineField({ name: "period", title: "Dates", type: "string", description: "For example: August to September 2026", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Your role", type: "string", validation: (r) => r.required() }),
    defineField({ name: "summary", title: "One-sentence summary", type: "text", rows: 2, validation: (r) => r.required().max(140) }),
    defineField({ name: "overview", title: "Project overview", type: "text", rows: 5, description: "Two or three sentences: who needed the work and why.", validation: (r) => r.required() }),
    defineField({ name: "problem", title: "The problem", type: "text", rows: 3, description: "What was wrong or missing before the work started." }),
    defineField({ name: "scope", title: "Scope of work", type: "array", of: [{ type: "string" }], description: "Three to five things you did." }),
    defineField({ name: "technologies", title: "Tools and methods", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "deliverables", type: "array", of: [{ type: "string" }], description: "What the client received." }),
    defineField({ name: "outcome", title: "Result", type: "text", rows: 3, description: "What came out of it. Leave out anything confidential." }),
    defineField({ name: "limits", title: "Limits", type: "text", rows: 2, description: "What the work does not cover or prove." }),
    defineField({
      name: "links", title: "Links", type: "array", description: "Public pages, papers or code the client allows you to share.",
      of: [{ type: "object", name: "projectLink", fields: [defineField({ name: "label", type: "string" }), defineField({ name: "url", type: "url" })] }],
    }),
    defineField({
      name: "image", title: "Photo", type: "image", options: { hotspot: true },
      description: "Only use photos you own, with the agreement of the people shown.",
      fields: [defineField({ name: "alt", title: "What the photo shows", type: "string" })],
    }),
    defineField({ name: "featured", title: "Show on the homepage", type: "boolean", initialValue: false, description: "The homepage shows the first three." }),
    defineField({ name: "order", title: "Display order", type: "number", initialValue: 99 }),
  ],
  orderings: [{ title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "client", media: "image" } },
});
