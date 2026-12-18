export const dynamic = "force-dynamic";

export function GET() {
  const env = process.env;

  return Response.json(
    {
      ok: true,
      app: "lineator-prompt-machine",
      hasSupabaseUrl: Boolean(env.NEXT_PUBLIC_SUPABASE_URL?.trim()),
      hasSupabaseAnonKey: Boolean(env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()),
      hasSupabaseServiceRoleKey: Boolean(env.SUPABASE_SERVICE_ROLE_KEY?.trim()),
      hasAnthropicApiKey: Boolean(env.ANTHROPIC_API_KEY?.trim()),
      hasStripeSecretKey: Boolean(env.STRIPE_SECRET_KEY?.trim()),
      hasStripeWebhookSecret: Boolean(env.STRIPE_WEBHOOK_SECRET?.trim()),
      hasStripePublishableKey: Boolean(env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim()),
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
