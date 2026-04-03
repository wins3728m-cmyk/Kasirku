export type StreamEvent = {
  type: 'stock_low' | 'sale_created' | 'purchase_created';
  message: string;
  createdAt: string;
};

const encoder = new TextEncoder();

export function sseMessage(event: StreamEvent) {
  return encoder.encode(`data: ${JSON.stringify(event)}\n\n`);
}
