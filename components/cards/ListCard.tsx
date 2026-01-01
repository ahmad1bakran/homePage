/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { User } from "lucide-react";
import { apiUrl } from "@/config/apiUrl";

export interface ListCardProps {
  title: string;
  date?: string | null;
  link: string;
  photoId?: string | null;
  city?: string | null;
  martyrdomSite?: string | null;
  showImage?: boolean;
  isMissing?: boolean;
}

const ListCard: React.FC<ListCardProps> = ({
  title,
  date,
  link,
  photoId,
  city,
  martyrdomSite,
  showImage = true,
  isMissing = false,
}) => {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoLoading, setPhotoLoading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!showImage || !photoId) {
      setPhotoUrl(null);
      setPhotoLoading(false);
      setImageLoaded(false);
      return;
    }

    let isMounted = true;
    let objectUrl: string | null = null;

    const load = async () => {
      try {
        setPhotoLoading(true);
        const res = await fetch(`${apiUrl}/api/file?id=${photoId}`);
        if (!res.ok) return;
        const blob = await res.blob();
        objectUrl = URL.createObjectURL(blob);
        if (isMounted) setPhotoUrl(objectUrl);
      } catch (err) {
        console.error("Failed to load image", err);
      } finally {
        if (isMounted) setPhotoLoading(false);
      }
    };

    load();

    return () => {
      isMounted = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [photoId, showImage]);

  return (
    <div className="h-full p-4 border border-[#C8A870]/50 rounded-lg shadow-md hover:shadow-[#C8A870] transition bg-white">
      <div className={showImage ? "flex items-start gap-4" : "text-right"}>
        {showImage && (
          <div className="w-20 h-24 rounded-lg overflow-hidden border bg-gray-50 flex items-center justify-center relative">
            {(photoLoading || (photoUrl && !imageLoaded)) && (
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-gray-200" />
                <div className="absolute inset-0 -translate-x-full animate-[listcard-shimmer_1.3s_linear_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
              </div>
            )}

            {photoUrl ? (
              <img
                src={photoUrl}
                alt={title}
                onLoad={() => setImageLoaded(true)}
                className={`w-full h-full object-cover transition-opacity ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            ) : (
              !photoLoading && <User className="w-10 h-10 text-[#0B3F3D]/60" />
            )}
            <style jsx global>{`
              @keyframes listcard-shimmer {
                0% {
                  transform: translateX(-100%);
                }
                100% {
                  transform: translateX(100%);
                }
              }
            `}</style>
          </div>
        )}

        <div className={showImage ? "flex-1 min-w-0 text-right" : ""}>
          <h3 className="text-xl font-bold text-[#0B3F3D] line-clamp-1">
            {title}
          </h3>

          <div className="text-gray-700 mt-1 space-y-1 text-sm">
            {city && <p>المدينة: {city}</p>}
            {martyrdomSite && (
              <p>
                {isMissing ? "موقع الاختفاء" : "موقع الاستشهاد"}:{" "}
                {martyrdomSite}
              </p>
            )}
            <p>التاريخ: {date ?? "---"}</p>
          </div>

          <Link
            href={link}
            className="inline-block mt-3 text-[#C8A870] hover:text-amber-600 font-medium"
          >
            عرض التفاصيل →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListCard;
