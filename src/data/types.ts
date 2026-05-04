export type Status = "Healthy" | "Degraded" | "Down";
export type NodeType = "Frontend" | "Middleware" | "Database";

export interface NodeData extends Record<string, unknown> {
  id: string;
  label: string;
  type: NodeType;
  status: Status;
  dependencies: string[];
}
