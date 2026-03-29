import dbConnect from "@/lib/db";
import { authOptions } from "@/lib/auth";
import Video, { IVedio } from "../../../../models/vedio";
import { getServerSession } from "next-auth";
import { NextRequest } from "next/server";

export async function GET() {
  try {
    await dbConnect();

   const videos = await Video.find()
  .sort({ createdAt: -1 })
  .limit(10)
  .lean();

    return Response.json({ videos });
  } catch (error) {
    return Response.json({ error: "Failed to fetch video" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const body: IVedio = await req.json();

    if (!body.url || !body.title || !body.description || !body.thumbnailUrl) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

   const videoData={
    ...body,
    controls:body?.controls??true,
    transformation:{
        height:1920,
        width:1080,
        quality:body.transformation?.quality??80
    }

   }

   const newVideo=await Video.create(videoData)
   return Response.json(newVideo)



  } catch (error) {
    return Response.json(
      { error: "Failed to create video" },
      { status: 500 }
    );
  }
}