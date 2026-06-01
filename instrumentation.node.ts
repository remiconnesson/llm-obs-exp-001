// instrumentation.node.ts
import { observe } from '@open-observe/sdk';

// The OTLP endpoint is behind Vercel Deployment Protection. The SDK reads
// OPEN_OBSERVE_OTLP_BYPASS from the environment (set in .env.local) and sends
// it as the `x-vercel-protection-bypass` header on every export, so we don't
// wire any secret here. `projectId` is sent as `x-open-observe-project-id`,
// which partitions storage in the multi-tenant dashboard.
await observe({
  serviceName: 'my-app',
  projectId: 'default',
  otlp: {
    traces: { endpoint: 'https://openobserve.labs.vercel.dev' },
    logs: { endpoint: 'https://openobserve.labs.vercel.dev' },
    metrics: { endpoint: 'https://openobserve.labs.vercel.dev', exportIntervalMillis: 5000 },
  },
});
