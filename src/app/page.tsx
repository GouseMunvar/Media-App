"use client";

import FileUpload from "./components/FileUpload";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [result, setResult] = useState<any>(null);
  const [time, setTime] = useState(0);

  // ✅ NEW: input states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const onSuccess = async (res: any) => {
    setResult(res);

    console.log("Upload successful:", res);

    try {
      await axios.post("/api/auth/video", {
        url: res.url,
        title: title || "Untitled Video",
        description: description || "No description",
         thumbnailUrl:
        res.thumbnailUrl ||
        res.thumbnail ||
        res.url, // last fallback (not ideal but prevents failure)
      });
    } catch (e) {
      console.error("Failed to send progress update:", e);
    }
  };

  const onProgress = async (progress: number) => {
    setTime(progress);
    console.log("Upload progress:", progress);
  };

  const isUploading = time > 0 && time < 100;
  const isDone = result && time >= 100;

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Upload a file
          </h1>
          <p className="text-zinc-400 mt-1 text-sm">
            Choose how you'd like to upload
          </p>
        </div>

        {/* Upload card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">

          {/* ✅ NEW INPUT FIELDS */}
          <div className="flex flex-col gap-3 mb-5">
            <input
              type="text"
              placeholder="Enter title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-sm outline-none focus:border-indigo-500"
            />

            <textarea
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-sm outline-none focus:border-indigo-500 resize-none"
              rows={3}
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">

            <button
              onClick={() => document.getElementById("upload-image")?.click()}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-xl bg-zinc-800 hover:bg-indigo-600 border border-zinc-700 hover:border-indigo-500 text-white transition-all duration-200 group"
            >
              <span className="text-2xl">🖼️</span>
              <div className="text-left">
                <p className="font-semibold text-sm">Upload Image</p>
                <p className="text-xs text-zinc-400 group-hover:text-indigo-200">
                  PNG, JPG, WEBP
                </p>
              </div>
            </button>

            <button
              onClick={() => document.getElementById("upload-video")?.click()}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-xl bg-zinc-800 hover:bg-violet-600 border border-zinc-700 hover:border-violet-500 text-white transition-all duration-200 group"
            >
              <span className="text-2xl">🎬</span>
              <div className="text-left">
                <p className="font-semibold text-sm">Upload Video</p>
                <p className="text-xs text-zinc-400 group-hover:text-violet-200">
                  MP4, MOV, AVI
                </p>
              </div>
            </button>

            <button
              onClick={() => document.getElementById("upload-file")?.click()}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-xl bg-zinc-800 hover:bg-emerald-600 border border-zinc-700 hover:border-emerald-500 text-white transition-all duration-200 group"
            >
              <span className="text-2xl">📄</span>
              <div className="text-left">
                <p className="font-semibold text-sm">Upload Document</p>
                <p className="text-xs text-zinc-400 group-hover:text-emerald-200">
                  PDF, DOCX, TXT
                </p>
              </div>
            </button>

            {/* Media page */}
            <button
              onClick={() => router.push("/media")}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-xl bg-zinc-800 hover:bg-blue-600 border border-zinc-700 hover:border-blue-500 text-white transition-all duration-200 group"
            >
              <span className="text-2xl">📁</span>
              <div className="text-left">
                <p className="font-semibold text-sm">Media</p>
                <p className="text-xs text-zinc-400 group-hover:text-blue-200">
                  Go to media library
                </p>
              </div>
            </button>

          </div>

          {/* Hidden FileUpload triggers */}
          <div className="hidden">
            <FileUpload
              id="upload-image"
              onSuccess={onSuccess}
              onProgress={onProgress}
              fileType="image"
            />
            <FileUpload
              id="upload-video"
              onSuccess={onSuccess}
              onProgress={onProgress}
              fileType="video"
            />
            <FileUpload
              id="upload-file"
              onSuccess={onSuccess}
              onProgress={onProgress}
              fileType="file"
            />
          </div>

          {/* Progress */}
          {isUploading && (
            <div className="mt-5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-zinc-400 uppercase tracking-widest">
                  Uploading
                </span>
                <span className="text-xs text-white">
                  {time}%
                </span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-2">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-violet-500"
                  style={{ width: `${time}%` }}
                />
              </div>
            </div>
          )}

          {/* Success */}
          {isDone && (
            <div className="mt-5 flex items-center gap-3 bg-emerald-950/60 border border-emerald-800/50 rounded-xl px-4 py-3">
              <span className="text-emerald-400 text-lg">✓</span>
              <div>
                <p className="text-emerald-400 text-sm font-semibold">
                  Upload complete
                </p>
                <p className="text-emerald-600 text-xs">
                  Your file was uploaded successfully.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}