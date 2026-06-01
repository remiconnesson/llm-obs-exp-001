// Next.js auto-loads this `register()` entrypoint once per server start.
// The actual OpenObserve setup uses Node APIs (otel SDK, fetch exporters),
// so it's isolated to the Node.js runtime and skipped on the Edge runtime.
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./instrumentation.node');
  }
}
