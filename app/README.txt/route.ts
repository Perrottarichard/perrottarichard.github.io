import { portfolioReadme } from '@/app/portfolio';

export const dynamic = 'force-static';

export function GET() {
  return new Response(portfolioReadme, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
