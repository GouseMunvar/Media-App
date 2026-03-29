'use client'

import { useEffect, useState } from 'react'
import { Video } from '@imagekit/next'

export default function Page() {
  const [videos, setVideos] = useState<any[]>([])

  useEffect(() => {
    getVideos()
  }, [])

  const getVideos = async () => {
    try {
      const res = await fetch('/api/auth/video')
      const data = await res.json()
      setVideos(data.videos)
    } catch (e) {
      console.error('Failed to fetch videos:', e)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      
      <h1 className="text-2xl font-bold mb-6">
        Latest Videos
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {videos.map((video) => (
          <div
            key={video._id}
            className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition"
          >
            <Video
              urlEndpoint="https://ik.imagekit.io/your_imagekit_id"
              src={video.url}
              controls
              width={400}
              height={250}
            />

            <div className="p-3">
              <h3 className="font-semibold text-white">
                {video.title}
              </h3>

              <p className="text-sm text-gray-400">
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}