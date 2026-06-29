import { isSuperAdmin } from "@/lib/access";
import { Tenant } from "@/payload-types";
import { CollectionConfig } from "payload";

export const Deliverables: CollectionConfig = {
  slug: "deliverables",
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
      label: "Deliverable Name",
      required: true,
    },
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
      required: true,
    },
    {
      name: "status",
      type: "select",
      options: [
        "Draft",
        "In Progress",
        "Sent for Review",
        "Approved",
        "Changes Requested",
        "Delivered",
      ],
      defaultValue: "Draft",
    },
    {
      name: "dueDate",
      type: "date",
    },
    {
      name: "file",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "notes",
      type: "richText",
    },
  ],
  timestamps: true,
};
