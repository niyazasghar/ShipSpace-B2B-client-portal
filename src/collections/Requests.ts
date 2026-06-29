import { isSuperAdmin } from "@/lib/access";
import { Tenant } from "@/payload-types";
import { CollectionConfig } from "payload";

export const Requests: CollectionConfig = {
  slug: "requests",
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
      label: "Request Title",
      required: true,
    },
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
    },
    {
      name: "requestType",
      type: "select",
      options: [
        "New Feature",
        "Content Change",
        "Bug Report",
        "Access Request",
        "File Request",
        "Invoice Question",
        "General Support",
      ],
      required: true,
    },
    {
      name: "priority",
      type: "select",
      options: ["Low", "Medium", "High", "Urgent"],
      defaultValue: "Medium",
    },
    {
      name: "status",
      type: "select",
      options: [
        "Open",
        "In Review",
        "Waiting for Client",
        "In Progress",
        "Resolved",
        "Closed",
      ],
      defaultValue: "Open",
    },
    {
      name: "description",
      type: "richText",
    },
    {
      name: "assignedTo",
      type: "relationship",
      relationTo: "users",
    },
  ],
  timestamps: true,
};
