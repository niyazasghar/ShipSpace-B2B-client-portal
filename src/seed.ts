import config from "@payload-config";
import { getPayload } from "payload";

export const seed = async (payloadInstance?: any) => {
  const payload = payloadInstance || await getPayload({ config });

  // Clear existing data
  await payload.delete({ collection: "users", where: { id: { exists: true } } });
  await payload.delete({ collection: "tenants", where: { id: { exists: true } } });
  await payload.delete({ collection: "projects", where: { id: { exists: true } } });
  await payload.delete({ collection: "deliverables", where: { id: { exists: true } } });
  await payload.delete({ collection: "invoices", where: { id: { exists: true } } });
  await payload.delete({ collection: "requests", where: { id: { exists: true } } });

  // 1. Create Super Admin User (and Admin Tenant)
  const adminTenant = await payload.create({
    collection: "tenants",
    data: {
      name: "ClientSpace Internal",
      slug: "admin",
      stripeAccountId: "acct_demo",
    },
  });

  const adminUser = await payload.create({
    collection: "users",
    data: {
      email: "admin@demo.com",
      password: "demo",
      roles: ["super-admin"],
      username: "admin",
      tenants: [
        {
          tenant: adminTenant.id,
        },
      ],
    },
  });

  // 2. Create Clients (Tenants)
  const clientsData = [
    { name: "Northline Ventures", slug: "northline", contactName: "Aisha Khan", contactEmail: "aisha@northline.com", industry: "Finance" },
    { name: "UrbanMart Retail", slug: "urbanmart", contactName: "Rohan Mehta", contactEmail: "rohan@urbanmart.com", industry: "Retail" },
    { name: "PrimeCare Clinics", slug: "primecare", contactName: "Sana Ali", contactEmail: "sana@primecare.com", industry: "Healthcare" },
  ];

  const createdClients = [];
  for (const client of clientsData) {
    const c = await payload.create({
      collection: "tenants",
      data: {
        name: client.name,
        slug: client.slug,
        contactName: client.contactName,
        contactEmail: client.contactEmail,
        industry: client.industry,
        stripeAccountId: "acct_demo_" + client.slug,
      },
    });
    createdClients.push(c);
  }

  // Create Client Users for Demo
  const clientUser = await payload.create({
    collection: "users",
    data: {
      email: "client@demo.com",
      password: "demo",
      roles: ["user"],
      username: "clientuser",
      tenants: [
        {
          tenant: createdClients[0].id,
        },
      ],
    },
  });

  // 3. Create Projects
  const projectsData = [
    { name: "Website Redesign", status: "In Progress", priority: "High", budget: 15000, tenant: createdClients[0].id },
    { name: "Client Portal Build", status: "Planning", priority: "Medium", budget: 25000, tenant: createdClients[0].id },
    { name: "Inventory Dashboard", status: "Review", priority: "High", budget: 12000, tenant: createdClients[1].id },
    { name: "CRM Automation", status: "Completed", priority: "Medium", budget: 8000, tenant: createdClients[2].id },
  ];

  const createdProjects = [];
  for (const proj of projectsData) {
    const p = await payload.create({
      collection: "projects",
      data: {
        name: proj.name,
        status: proj.status,
        priority: proj.priority,
        budget: proj.budget,
        tenant: proj.tenant,
      },
      req: { user: adminUser } as any, 
    });
    createdProjects.push(p);
  }

  // 4. Create Deliverables
  const deliverablesData = [
    { name: "Homepage Wireframe", project: createdProjects[0].id, status: "Sent for Review", tenant: createdClients[0].id },
    { name: "API Architecture Document", project: createdProjects[1].id, status: "Draft", tenant: createdClients[0].id },
    { name: "Dashboard Prototype", project: createdProjects[2].id, status: "Approved", tenant: createdClients[1].id },
  ];

  for (const deliv of deliverablesData) {
    const d = await payload.create({
      collection: "deliverables",
      data: {
        name: deliv.name,
        project: deliv.project,
        status: deliv.status,
        tenant: deliv.tenant,
      },
      req: { user: adminUser } as any,
    });
  }

  // 5. Create Invoices
  const invoicesData = [
    { name: "INV-24091", amount: 5000, paymentStatus: "Pending", project: createdProjects[0].id, tenant: createdClients[0].id },
    { name: "INV-24092", amount: 12500, paymentStatus: "Paid", project: createdProjects[1].id, tenant: createdClients[0].id },
    { name: "INV-24093", amount: 4000, paymentStatus: "Draft", project: createdProjects[2].id, tenant: createdClients[1].id },
  ];

  for (const inv of invoicesData) {
    const i = await payload.create({
      collection: "invoices",
      data: {
        name: inv.name,
        amount: inv.amount,
        paymentStatus: inv.paymentStatus,
        project: inv.project,
        tenant: inv.tenant,
      },
      req: { user: adminUser } as any,
    });
  }

  // 6. Create Requests
  const requestsData = [
    { name: "Update team section copy", requestType: "Content Change", priority: "Low", status: "Open", project: createdProjects[0].id, tenant: createdClients[0].id },
    { name: "Fix mobile menu bug", requestType: "Bug Report", priority: "Urgent", status: "In Progress", project: createdProjects[0].id, tenant: createdClients[0].id },
  ];

  for (const req of requestsData) {
    const r = await payload.create({
      collection: "requests",
      data: {
        name: req.name,
        requestType: req.requestType,
        priority: req.priority,
        status: req.status,
        project: req.project,
        tenant: req.tenant,
      },
      req: { user: adminUser } as any,
    });
  }

  console.log("✅ Seeding complete successfully");
};

// Run directly if this script is executed
if (typeof require !== 'undefined' && require.main === module) {
  seed().then(() => process.exit(0)).catch(e => {
    console.error(e);
    process.exit(1);
  });
}
