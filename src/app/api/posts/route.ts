import { NextResponse } from 'next/server'
import { getPosts } from '@/lib/api'

export async function GET() {
  const posts = await getPosts()
  return NextResponse.json(posts)
}
