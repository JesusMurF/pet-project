import prisma from '@/prisma';

export async function GET(request: Request) {
  const users = await prisma.user.findMany();

  return new Response(JSON.stringify(users));
}
