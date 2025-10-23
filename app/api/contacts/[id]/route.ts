import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = Number(params.id)
    if (Number.isNaN(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 })

    const contact = await prisma.contact.findUnique({ where: { id } })
    if (!contact) return NextResponse.json({ error: "Not found" }, { status: 404 })

    return NextResponse.json(contact)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch contact" }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = Number(params.id)
    if (Number.isNaN(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 })

    const body = await request.json()
    const { name, email, subject, message } = body

    const contact = await prisma.contact.update({
      where: { id },
      data: { name, email, subject, message },
    })

    return NextResponse.json(contact)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update contact" }, { status: 500 })
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = Number(params.id)
    if (Number.isNaN(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 })

    await prisma.contact.delete({ where: { id } })
    return NextResponse.json({ ok: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete contact" }, { status: 500 })
  }
}
