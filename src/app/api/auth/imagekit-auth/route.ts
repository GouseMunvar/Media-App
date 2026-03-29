import { getUploadAuthParams } from "@imagekit/next/server";

export async function GET() {
  try {
    if (!process.env.NEXT_PRIVATE_KEY || !process.env.NEXT_PUBLIC_PUBLIC_KEY) {
      throw new Error("ImageKit keys not configured");
    }

    const authenticationParameters = getUploadAuthParams({
      privateKey: process.env.NEXT_PRIVATE_KEY,      // server only
      publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY, // public key
      urlEndpoint: process.env.NEXT_PUBLIC_URL_ENDPOINT, // optional but recommended
    });

    return new Response(
      JSON.stringify({
        authenticationParameters,
        publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY, // correct public key
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (e: any) {
    return new Response(
      JSON.stringify({ error: "Unauthorized", message: e.message }),
      { status: 401, headers: { "Content-Type": "application/json" } }
    );
  }
}