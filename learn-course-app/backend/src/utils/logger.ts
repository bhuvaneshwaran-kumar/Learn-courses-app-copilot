export function logEvent(eventType: string, payload: unknown) {
  const entry = {
    ts: new Date().toISOString(),
    event: eventType,
    payload,
  };
  console.log(JSON.stringify(entry));
}
