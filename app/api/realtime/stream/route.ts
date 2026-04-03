import { sseMessage } from '@/lib/realtime';

export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      const timer = setInterval(() => {
        controller.enqueue(
          sseMessage({
            type: 'stock_low',
            message: 'Produk dengan stok rendah terdeteksi.',
            createdAt: new Date().toISOString()
          })
        );
      }, 10000);

      return () => clearInterval(timer);
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive'
    }
  });
}
