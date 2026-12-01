import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CategoryView } from "@/components/site/category-view"
import { getRoom, roomSlugs } from "@/lib/media"

type RoomPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return roomSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { slug } = await params
  const room = getRoom(slug)
  if (!room) return {}

  return {
    title: room.metaTitle,
    description: room.lede,
  }
}

/** One template, six rooms. An unknown slug falls through to the branded 404. */
export default async function RoomPage({ params }: RoomPageProps) {
  const { slug } = await params
  const room = getRoom(slug)
  if (!room) notFound()

  return <CategoryView room={room} />
}
