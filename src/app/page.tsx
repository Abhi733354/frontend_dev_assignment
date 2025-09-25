'use client'

import { WorkerType } from '@/types/workers'
import { useState, useEffect } from 'react'
import WorkerCard from '../../src/app/component/WorkerCard'

export default function WorkersPage() {
  const [workersData, setWorkersData] = useState<WorkerType[]>([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await import('../../workers.json')
        setWorkersData(response.default)
      } catch (error) {
        console.error('Failed to load workers:', error)
      }
    }
    loadData()
  }, [])

  return (
    <section className="py-10">
      <h2 className="text-3xl font-bold mb-8 text-center text-green-400">
        Our Workers
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {workersData
          .filter((worker) => worker.pricePerDay > 0 && worker.id !== null)
          .sort((a, b) => a.name.localeCompare(b.name))
          .map((worker: WorkerType) => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
      </div>
    </section>
  )
}
