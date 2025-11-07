export const dynamic = 'force-static'
 
export async function GET() {

  const data = [{name:"Menja"}]
 
  return Response.json({ data })
}