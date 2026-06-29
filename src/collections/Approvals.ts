import { isSuperAdmin } from "@/lib/access";
import { Tenant } from "@/payload-types";
import { CollectionConfig } from "payload";

export const Approvals: CollectionConfig = {
  slug: "approvals",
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
      label: "Approval Item Name",
      required: true,
    },
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
    },
    {
      name: "type",
      type: "select",
      options: [
        "Deliverable",
        "Proposal",
        "Design",
        "Invoice",
        "Content",
      ],
      required: true,
    },
    {
      name: "status",
      type: "select",
      options: ["Pending", "Approved", "Changes Requested", "Expired"],
      defaultValue: "Pending",
    },
    {
      name: "dueDate",
      type: "date",
    },
    {
      name: "requestedBy",
      type: "relationship",
      relationTo: "users",
    },
  ],
  timestamps: true,
};
