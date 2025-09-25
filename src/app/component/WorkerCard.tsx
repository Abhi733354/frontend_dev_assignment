'use client'

import { WorkerType } from '@/types/workers'
import Image from 'next/image'

type Props = {
  worker: WorkerType
}

export default function WorkerCard({ worker }: Props) {
  return (
    <article
      className="rounded-xl overflow-hidden bg-gray-900 border border-gray-800 shadow hover:shadow-lg hover:scale-[1.02] transition-transform duration-300"
    >
      <div className="w-full h-48 relative">
        <Image
          src={worker.image || '/placeholder.png'}
          alt={worker.name || 'Worker'}
          fill
          className="object-cover"
          priority={worker.id <= 10}
          loading={worker.id > 10 ? 'lazy' : 'eager'}
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold">{worker.name}</h3>
        <p className="text-gray-400">{worker.service}</p>
        <p className="mt-2 font-medium text-green-400">
          ₹{Math.round(worker.pricePerDay * 1.18)} / day
        </p>
      </div>
    </article>
  )
}
 