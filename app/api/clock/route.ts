export const dynamic = 'force-dynamic';
export async function GET(){return Response.json({now:Date.now(),configured:false},{headers:{'Cache-Control':'no-store'}})}
