export async function GET(req: Request,{params}:{params:string[]}) {
    console.log(await params)
  return Response.json({ message: "Hello World" });
}