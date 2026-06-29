import { isSuperAdmin } from "@/lib/access";
import { Tenant } from "@/payload-types";
import { CollectionConfig } from "payload";

export const Projects: CollectionConfig = {
  slug: "projects",
  access: {
    read: () => true,
    create: ({ req }) => {
      if (isSuperAdmin(req.user)) return true;
      const tenant = req.user?.tenants?.[0]?.tenant as Tenant;
      return Boolean(tenant);
    },
    update: ({ req }) => {
      if (isSuperAdmin(req.user)) return true;
      const tenant = req.user?.tenants?.[0]?.tenant as Tenant;
      return Boolean(tenant);
    },
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  admin: {
    useAsTitle: "name",
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Project Name",
      required: true,
    },
    {
      name: "description",
      label: "Project Scope",
      type: "richText",
    },
    {
      name: "status",
      type: "select",
      options: [
        "Planning",
        "In Progress",
        "Review",
        "Waiting for Client",
        "Completed",
        "On Hold",
      ],
      defaultValue: "Planning",
    },
    {
      name: "startDate",
      type: "date",
    },
    {
      name: "dueDate",
      type: "date",
    },
    {
      name: "progress",
      type: "number",
      min: 0,
      max: 100,
      defaultValue: 0,
    },
    {
      name: "priority",
      type: "select",
      options: ["Low", "Medium", "High", "Urgent"],
      defaultValue: "Medium",
    },
    {
      name: "budget",
      type: "number",
      label: "Budget/Value",
    },
  ],
  timestamps: true,
};
