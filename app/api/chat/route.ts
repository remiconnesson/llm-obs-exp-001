import { streamText, UIMessage, convertToModelMessages } from 'ai';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: "openai/gpt-5.4-nano",
    messages: await convertToModelMessages(messages),
    experimental_telemetry: {
      isEnabled: true,
    }
  });

  return result.toUIMessageStreamResponse();
}
