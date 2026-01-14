export type BackendKey = "node" | "go" | "php" | "rust";

export const backends: Record<
  BackendKey,
  {
    name: string;
    framework: string;
    purpose: string;
    why: string;
    examples: string[];
  }
> = {
  node: {
    name: "Node.js",
    framework: "Fastify",
    purpose: "API & integrations",
    why: "Rapid iteration and a rich ecosystem for user-facing APIs.",
    examples: ["REST APIs", "BFFs", "Third-party integrations"],
  },
  go: {
    name: "Go",
    framework: "net/http",
    purpose: "Concurrency & realtime",
    why: "Efficient handling of many concurrent connections with predictable performance.",
    examples: ["Chat systems", "Streaming APIs", "Fan-out services"],
  },
  php: {
    name: "PHP",
    framework: "Laravel",
    purpose: "Business workflows",
    why: "High developer productivity and strong conventions for domain logic.",
    examples: ["Admin dashboards", "Billing systems", "CRUD workflows"],
  },
  rust: {
    name: "Rust",
    framework: "Axum",
    purpose: "Performance-critical paths",
    why: "Memory safety and predictable latency under high load.",
    examples: ["High-throughput APIs", "Core services"],
  },
};
