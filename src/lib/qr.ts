import { cacheLife, cacheTag } from "next/cache";
import QRCode from "qrcode";

export async function generateQrDataUri(url: string): Promise<string> {
  "use cache";
  cacheLife("releases");
  cacheTag("qr-codes");

  const svg = await QRCode.toString(url, {
    type: "svg",
    margin: 2,
    errorCorrectionLevel: "M",
    color: {
      dark: "#090a0d",
      light: "#ffffff",
    },
  });

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
