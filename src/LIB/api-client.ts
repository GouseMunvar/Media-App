import { IVedio } from "@/models/video"

export type VideoFormData = Omit<IVideo, "_id">

type FetchOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE"
  body?: any
  headers?: Record<string, string>
}

class ApiClient {

  private async fetch<T>(
    endpoint: string,
    options: FetchOptions = {}
  ): Promise<T> {

    const { method = "GET", body, headers = {} } = options

    const defaultHeaders = {
      "Content-Type": "application/json",
      ...headers,
    }

    const response = await fetch(`/api${endpoint}`, {
      method,
      headers: defaultHeaders,
      body: body ? JSON.stringify(body) : undefined,
    })

    if (!response.ok) {
      throw new Error("API request failed")
    }

    return response.json()
  }

  async getVideos() {
    return this.fetch<IVedio[]>("/videos")
  }

  async createVideo(videoData: VideoFormData) {
    return this.fetch<IVedio>("/videos", {
      method: "POST",
      body: videoData,
    })
  }
}

export const apiClient = new ApiClient()