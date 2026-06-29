import { isSuperAdmin } from "@/lib/access";
import { Tenant } from "@/payload-types";
import { CollectionConfig } from "payload";

export const Invoices: CollectionConfig = {
  slug: "invoices",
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
      label: "Invoice Name/ID",
      required: true,
    },
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
    },
    {
      name: "amount",
      type: "number",
      required: true,
    },
    {
      name: "dueDate",
      type: "date",
    },
    {
      name: "paymentStatus",
      type: "select",
      options: ["Draft", "Pending", "Paid", "Overdue", "Failed"],
      defaultValue: "Draft",
    },
    {
      name: "issuedDate",
      type: "date",
    },
    {
      name: "stripeCheckoutSessionId",
      type: "text",
    },
    {
      name: "paymentMethod",
      type: "text",
    },
    {
      name: "file",
      type: "upload",
      relationTo: "media",
    },
  ],
  timestamps: true,
};
