import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

type Params = {
  params: Promise<{ id: string }>
}

export async function PUT(req: Request, { params }: Params) {
  const { id } = await params 
  const body = await req.json()

  if (!body || Object.keys(body).length === 0) {
    return NextResponse.json(
      { error: "Nothing to update" },
      { status: 400 }
    )
  }

  const { data, error } = await supabase
    .from("quote")
    .update(body)
    .eq("id", Number(id))
    .select()

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  if (!data || data.length === 0) {
    return NextResponse.json(
      { error: "Quote not found" },
      { status: 404 }
    )
  }

  return NextResponse.json(data[0])
}

export async function DELETE(_: Request, { params }: Params) {
  const { id } = await params

  const { error } = await supabase
    .from("quote")
    .delete()
    .eq("id", Number(id))

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json({ success: true })
}
