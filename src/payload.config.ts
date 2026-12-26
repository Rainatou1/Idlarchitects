import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig, type Access, type CollectionConfig } from "payload";
import path from "node:path";
import { projectSlug } from "./projectSlug.mjs";

const src = path.resolve(process.cwd(), "src");
const databaseURL = process.env.DATABASE_URL?.trim();

const isAdmin: Access = ({ req }) => req.user?.collection === "users";
const adminWrites = { create: isAdmin, update: isAdmin, delete: isAdmin };
const published = { _status: { equals: "published" } };

const Projects: CollectionConfig = {
  slug: "projects",
  admin: { useAsTitle: "title" },
  versions: { drafts: true },
  access: {
    ...adminWrites,
    read: (args) => (isAdmin(args) ? true : published),
    readVersions: isAdmin,
  },
  fields: [
    { name: "title", type: "text", localized: true, required: true },
    {
      name: "slug", type: "text", localized: true, unique: true, required: true,
      admin: { components: { Field: "/ProjectSlugField#ProjectSlugField" } },
      hooks: {
        beforeValidate: [
          ({ value, siblingData, originalDoc }) =>
            projectSlug(value, siblingData.title, originalDoc),
        ],
      },
    },
    { name: "description", type: "richText", localized: true },
    { name: "location", type: "text" },
    { name: "year", type: "number", admin: { step: 1 } },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Logement", value: "residential" },
        { label: "Équipement public", value: "public" },
        { label: "Bureaux", value: "office" },
        { label: "Commerce", value: "retail" },
        { label: "Architecture intérieure", value: "interior" },
        { label: "Urbanisme", value: "urbanism" },
        { label: "Autre", value: "other" },
      ],
    },
    { name: "coverImage", type: "upload", relationTo: "media" },
    { name: "gallery", type: "upload", relationTo: "media", hasMany: true },
    { name: "featured", type: "checkbox", defaultValue: false },
  ],
};

const Media: CollectionConfig = {
  slug: "media",
  upload: {
    staticDir: path.resolve(process.cwd(), "media"),
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"],
  },
  access: {
    ...adminWrites,
    read: async (args) => {
      if (isAdmin(args)) return true;

      // Read only published references, without populating media recursively.
      const { req } = args;
      const { docs } = await req.payload.find({
        collection: "projects",
        req,
        overrideAccess: false,
        draft: false,
        depth: 0,
        pagination: false,
        select: { coverImage: true, gallery: true },
      });
      const ids = new Set<number>();
      for (const project of docs) {
        for (const image of [project.coverImage, ...(project.gallery ?? [])]) {
          if (image) ids.add(typeof image === "number" ? image : image.id);
        }
      }
      return { id: { in: [...ids] } };
    },
  },
  fields: [{ name: "alt", type: "text", localized: true }],
};

export default buildConfig({
  // Payload refuses to initialize without a secret. Keep offline generation
  // available, but never let pg fall back to a default local database.
  secret: databaseURL ? process.env.PAYLOAD_SECRET || "" : "",
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "",
  db: postgresAdapter({
    pool: { connectionString: databaseURL },
    disableCreateDatabase: true,
  }),
  editor: lexicalEditor(),
  graphQL: { disable: true, disablePlaygroundInProduction: true },
  admin: {
    user: "users",
    importMap: { baseDir: src },
  },
  collections: [
    { slug: "users", auth: true, access: adminWrites, fields: [] },
    Projects,
    Media,
  ],
  localization: { locales: ["fr", "en"], defaultLocale: "fr", fallback: false },
  typescript: { outputFile: path.join(src, "payload-types.ts") },
});
