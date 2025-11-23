import Image from 'next/image'
import Link from 'next/link'

import Catalogue from '@/app/(user)/(unauth)/blog/[name]/components/Catalogue'
import { SuggestPostCard } from '@/app/(user)/(unauth)/blog/[name]/components/SuggestPostCard'
import { CityResponse } from '@/types/city.type'
import { Session } from '@/types/common.type'
import { PlaceRelevant } from '@/types/place.type'
import { slugify } from '@/utils/helpers'

interface SuggestPostCardProps {
  _id: string
  type: string
  price_range: string
  image_urls: string[]
  description: string
  sections: Session[]
  name: string
  city: Partial<CityResponse>
  related_posts: PlaceRelevant[]
}

export default function TitlePost({ ...props }: SuggestPostCardProps) {
  return (
    <section className="md:grid md:grid-cols-3 px-10 md:px-[80px] lg:px-[180px] flex flex-col gap-10">
      <div className="flex flex-col gap-8 col-span-2">
        <h1 className="text-3xl leading-10 font-bold text-start max-w-3xl">{props.name}</h1>
        <p className="text-lg text-justify">{props.description}</p>
        <div className="flex flex-col gap-2">
          <p className="text-xs text-black/60 text-center tracking-widest uppercase">Relevant reading</p>
          <div className="group rounded-2xl h-[120px] md:h-[200px] w-full flex justify-between items-center gap-4 border border-gray-300 overflow-hidden">
            {props.related_posts.length > 0 && (
              <div className="relative w-[400px] h-full rounded-l-2xl overflow-hidden">
                <Image
                  src={props.related_posts[0].image_urls[0]}
                  alt={props.related_posts[0].name}
                  fill
                  className="object-cover absolute group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            )}
            <div className="flex flex-col gap-2 p-2 md:p-6">
              <p className="text-[clamp(0.75rem,2vw,0.875rem)] text-black/70 md:line-clamp-3 line-clamp-2">
                Bạn đang tìm kiếm những blog về phiêu lưu và du lịch hay nhất để theo dõi? Hãy xem:
              </p>
              <Link
                href={{
                  pathname: `/blog/${slugify(props.related_posts[0]?.name || '')}`,
                  query: { id: props.related_posts[0]?._id },
                }}
                className="text-black font-bold text-[clamp(1rem,2vw,1.5rem)] md:line-clamp-4 line-clamp-2"
              >
                {props.related_posts[0]?.name || 'No related post found'}
              </Link>
            </div>
          </div>
        </div>
        <Catalogue data={props.sections} />
        {props.sections.map((section, index) => (
          <div className="flex flex-col gap-4" key={index}>
            <h1 className="text-3xl leading-10 font-bold text-start max-w-3xl">{section.title}</h1>
            {section.images.length > 0 && (
              <div className="w-full h-[400px] relative overflow-hidden">
                <Image
                  src={section.images[0]}
                  alt={section.title}
                  fill
                  className="object-cover absolute group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            )}
            <p className="text-lg text-justify">{section.content}</p>
          </div>
        ))}
      </div>
      <div className="max-w-2xl w-full">
        <div className="flex flex-col gap-4">
          {props.related_posts.map((related_post) => (
            <SuggestPostCard key={related_post._id} {...related_post} />
          ))}
        </div>
      </div>
    </section>
  )
}
