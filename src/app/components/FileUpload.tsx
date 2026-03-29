"use client";

import { upload } from "@imagekit/next";
import { useState, useRef } from "react";

interface FileUploadProps {
  onSuccess: (res: any) => void;
  onProgress?: (progress: number) => void;
  fileType?: "image" | "video" | "file";
  id?: string;
}

const FileUpload = ({ onSuccess, onProgress, fileType = "image", id }: FileUploadProps) => {
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File) => {
    if (fileType === "video") {
      if (!file.type.startsWith("video/")) {
        setError("Please upload a valid video file");
        return false;
      }
      if (file.size > 100 * 1024 * 1024) {
        setError("File size must be less than 100 MB");
        return false;
      }
    }

    if (fileType === "image" && !file.type.startsWith("image/")) {
      setError("Please upload a valid image file");
      return false;
    }

    if (fileType === "file") {
      const allowed = [
        "application/pdf",
        "application/msword",
        "text/plain",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowed.includes(file.type)) {
        setError("Please upload a PDF, DOCX, or TXT file");
        return false;
      }
    }

    return true;
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!validateFile(file)) return;

    setError(null);
    setUploading(true);

    try {
      // Fetch signed params from server
      const authRes = await fetch("/api/auth/imagekit-auth");
      const auth = await authRes.json();

      if (!auth?.authenticationParameters) {
        throw new Error("Missing authentication parameters");
      }

      const res = await upload({
        file,
        fileName: file.name,
        publicKey: auth.publicKey || process.env.NEXT_PRIVATE_KEY!,
        signature: auth.authenticationParameters.signature,
        expire: auth.authenticationParameters.expire,
        token: auth.authenticationParameters.token,
        onProgress: (event) => {
          if (event.lengthComputable && onProgress) {
            const percent = (event.loaded / event.total) * 100;
            onProgress(Math.round(percent));
          }
        },
      });

      onSuccess(res);
    } catch (err) {
      console.error(err);
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const accept =
    fileType === "video"
      ? "video/*"
      : fileType === "file"
      ? ".pdf,.doc,.docx,.txt"
      : "image/*";

  return (
    <div>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />

      {uploading && <p className="text-sm text-blue-400 mt-2">Uploading...</p>}

      {error && (
        <p className="mt-3 text-xs text-red-400 bg-red-950/40 border border-red-800/40 rounded-lg px-3 py-2">
          ⚠️ {error}
        </p>
      )}
    </div>
  );
};

export default FileUpload;