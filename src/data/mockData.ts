import type { NodeData } from "./types";

export const initialNodes: NodeData[] = [
  { id: "fe-web", label: "Web App", type: "Frontend", status: "Healthy", dependencies: ["mw-gateway"] },
  { id: "fe-mobile", label: "Mobile App", type: "Frontend", status: "Healthy", dependencies: ["mw-gateway"] },
  { id: "fe-admin", label: "Admin Portal", type: "Frontend", status: "Degraded", dependencies: ["mw-auth", "mw-gateway"] },
  { id: "mw-gateway", label: "API Gateway", type: "Middleware", status: "Healthy", dependencies: ["mw-auth", "mw-billing"] },
  { id: "mw-auth", label: "Auth Service", type: "Middleware", status: "Healthy", dependencies: ["db-users"] },
  { id: "mw-billing", label: "Billing Service", type: "Middleware", status: "Healthy", dependencies: ["db-transactions", "mw-notify"] },
  { id: "mw-notify", label: "Notification Service", type: "Middleware", status: "Healthy", dependencies: [] },
  { id: "db-users", label: "Users DB", type: "Database", status: "Healthy", dependencies: [] },
  { id: "db-transactions", label: "Transactions DB", type: "Database", status: "Healthy", dependencies: [] },
  { id: "db-analytics", label: "Analytics DB", type: "Database", status: "Degraded", dependencies: [] },
];
