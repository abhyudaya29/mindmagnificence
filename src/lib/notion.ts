import { Client } from "@notionhq/client";
import { NotionToMarkdown } from "notion-to-md";

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const n2m = new NotionToMarkdown({ notionClient: notion });

export async function getPublishedPosts() {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: { property: "Status", status: { equals: "Published" } },
    sorts: [{ property: "Created", direction: "descending" }],
  });

  return response.results.map((page: any) => ({
    id: page.id,
    title: page.properties.Name?.title[0]?.plain_text ?? "",
    slug: page.properties.Slug?.rich_text[0]?.plain_text ?? "",
    excerpt: page.properties.Excerpt?.rich_text[0]?.plain_text ?? "",
    coverImage: page.properties["Cover Image"]?.files?.[0]?.file?.url ?? null,
    tags: page.properties.Tags?.multi_select?.map((t: any) => t.name) ?? [],
    publishedDate: page.properties["Created"]?.created_time ?? null,
    seoTitle: page.properties["SEO Title"]?.rich_text[0]?.plain_text ?? "",
    seoDescription: page.properties["SEO Description"]?.rich_text[0]?.plain_text ?? "",
  }));
}

export async function getPostBySlug(slug: string) {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID!,
    filter: { property: "Slug", rich_text: { equals: slug } },
  });

  const page = response.results[0];
  if (!page) return null;

  const mdBlocks = await n2m.pageToMarkdown(page.id);
  const markdown = n2m.toMarkdownString(mdBlocks).parent;

  return {
    title: (page as any).properties.Name?.title[0]?.plain_text ?? "",
    excerpt: (page as any).properties.Excerpt?.rich_text[0]?.plain_text ?? "",
    coverImage: (page as any).properties["Cover Image"]?.files?.[0]?.file?.url ?? null,
    seoTitle: (page as any).properties["SEO Title"]?.rich_text[0]?.plain_text ?? "",
    seoDescription: (page as any).properties["SEO Description"]?.rich_text[0]?.plain_text ?? "",
    markdown,
  };
}
