import { useState } from 'react'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import lake from '../assets/moraine-lake.webp'
import mountains from '../assets/seceda.webp'
import valley from '../assets/yosemite.webp'

const scenes = [
  { image: lake, title: 'Moraine Lake', location: 'Alberta, Canada' },
  { image: mountains, title: 'Seceda', location: 'Dolomites, Italy' },
  { image: valley, title: 'Yosemite Valley', location: 'California, USA' },
]

export default function Scenery() {
  const [index, setIndex] = useState(0)
  const scene = scenes[index]
  const button = 'grid size-9 place-items-center rounded-full border border-white/55 bg-white/10 backdrop-blur-md transition hover:bg-white hover:text-[#153733] focus-visible:outline-white sm:size-11'

  return (
    <section aria-label="Alpine landscapes" aria-roledescription="carousel"
      className="relative h-[clamp(150px,23svh,240px)] overflow-hidden rounded-[20px] bg-[#214e4d] text-white md:h-auto md:rounded-[28px]">
      {scenes.map(({ image, title }, i) => (
        <img key={title} src={image} alt="" fetchPriority={i === 0 ? 'high' : 'low'}
          className={`absolute inset-0 size-full object-cover object-[center_54%] motion-safe:transition-opacity motion-safe:duration-500 md:object-center ${i === index ? 'opacity-100' : 'opacity-0'}`} />
      ))}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-[#041c24]/85 to-transparent px-5 pt-14 pb-4 md:p-8 md:pt-28 xl:p-11 xl:pt-36">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-xl font-bold tracking-tight md:text-[28px]">{scene.title}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-white/95 md:text-[15px]">
            <MapPin size={16} aria-hidden="true" /> {scene.location}
          </p>
        </div>
        <div className="flex gap-2 md:gap-3">
          <button type="button" aria-label="Previous landscape" className={button}
            onClick={() => setIndex((index + scenes.length - 1) % scenes.length)}>
            <ArrowLeft size={19} />
          </button>
          <button type="button" aria-label="Next landscape" className={button}
            onClick={() => setIndex((index + 1) % scenes.length)}>
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </section>
  )
}
