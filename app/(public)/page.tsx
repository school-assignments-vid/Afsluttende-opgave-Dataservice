"use client";

import { Carousel } from "@/components/public/carousel";
import Image from "next/image";
import useSWRImmutable from "swr/immutable";
import { IconAlertTriangle, IconForbid } from "@tabler/icons-react";

const fetcher = (url: string | URL | Request) =>
  fetch(url).then((res) => res.json());

const BASE_API_IMAGE_URL = "http://localhost:5023/images/";

const KEY_ABOUT = "http://localhost:5023/aboutus";
const KEY_REVIEWS = "http://localhost:5023/reviews";
const KEY_SERVICES = "http://localhost:5023/services?limit=2";

interface AboutData {
  _id: string;
  title: string;
  content: string;
}

interface ReviewItem {
  _id: string;
  author: string;
  content: string;
}

interface ServiceItem {
  _id: string;
  title: string;
  content: string;
  image: string;
}

type ReviewsData = ReviewItem[];
type ServicesData = ServiceItem[];

function AboutSkeleton() {
  return (
    <div className="h-full w-1/2 gap-6 flex flex-col justify-center animate-pulse">
      <div className="h-10 w-2/3 bg-success-700/30 rounded-md" />
      <div className="h-1 w-28 bg-success-700/30 rounded-md mb-4" />
      <div className="space-y-3">
        <div className="h-4 w-full bg-gray-300 rounded" />
        <div className="h-4 w-11/12 bg-gray-300 rounded" />
        <div className="h-4 w-5/6 bg-gray-300 rounded" />
        <div className="h-4 w-3/4 bg-gray-300 rounded" />
      </div>
      <div className="rounded-lg bg-success-700/30 h-12 w-48 self-start mt-4" />
    </div>
  );
}

function ServiceSkeleton() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden animate-pulse">
      <div className="relative w-full aspect-square bg-gray-300" />
      <div className="p-4 flex flex-col gap-2 h-1/3">
        <div className="h-6 w-3/4 bg-success-700/30 rounded-md" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-5/6 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

function ReviewCarouselSkeleton() {
  return (
    <div className="w-full p-8 min-h-[400px] flex flex-col items-center justify-center animate-pulse">
      <div className="p-6 h-full flex flex-col justify-center items-center text-center max-w-4xl mx-auto space-y-6">
        <div className="h-8 w-full bg-white/20 rounded-lg" />
        <div className="h-8 w-11/12 bg-white/20 rounded-lg" />
        <div className="h-8 w-5/6 bg-white/20 rounded-lg" />
        <div className="mt-8 pt-4 h-6 w-40 bg-white/30 rounded-md" />
      </div>
    </div>
  );
}

function GenericError({
  message,
  isCritical = false,
}: {
  message: string;
  isCritical?: boolean;
}) {
  const Icon = isCritical ? IconForbid : IconAlertTriangle;
  const colorClasses = isCritical
    ? "bg-red-50 border-red-300 text-red-600"
    : "bg-yellow-50 border-yellow-300 text-yellow-600";
  const iconColor = isCritical ? "text-red-500" : "text-yellow-500";
  const title = isCritical ? "Critical Data Error" : "Optional Content Missing";

  return (
    <div
      className={`p-4 border-l-4 ${colorClasses} rounded-md shadow-md flex items-center gap-4 max-w-lg mx-auto`}
    >
      <Icon className={`w-8 h-8 shrink-0 ${iconColor}`} />
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const {
    data: aboutData,
    error: aboutError,
    isLoading: aboutLoading,
  } = useSWRImmutable<AboutData>(KEY_ABOUT, fetcher);

  const {
    data: reviewsData,
    error: reviewsError,
    isLoading: reviewsLoading,
  } = useSWRImmutable<ReviewsData>(KEY_REVIEWS, fetcher);

  const {
    data: servicesData,
    error: servicesError,
    isLoading: servicesLoading,
  } = useSWRImmutable<ServicesData>(KEY_SERVICES, fetcher);

  const isInitialLoading = aboutLoading || servicesLoading;
  const services = servicesData ?? [];

  if (aboutError || servicesError) {
    const errorMessage = aboutError
      ? "Could not load 'About Us' content."
      : "Could not load 'Services' content.";

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8">
        <GenericError message={errorMessage} isCritical={true} />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Main Section */}
      <section className="bg-accent/40 h-[600px] w-full flex flex-row gap-8 p-8">
        {/* About */}
        {isInitialLoading ? (
          <AboutSkeleton />
        ) : (
          <div className="h-full w-1/2 gap-6 flex flex-col justify-center">
            <h1 className="text-5xl font-semibold">
              Velkommen til{" "}
              <span className="text-success-700/60 saturate-250">
                Vibord Haveservice
              </span>
            </h1>
            <div className="h-1 w-28 bg-success-700/60 saturate-250 mb-4" />
            <div
              className="prose max-w-none text-gray-700"
              dangerouslySetInnerHTML={{
                __html: aboutData?.content ?? "Ingen information fundet.",
              }}
            />
            <button className="rounded-lg bg-success-700/60 saturate-250 text-white font-medium py-4 px-8 self-start hover:bg-success-800 transition-colors">
              SE ALLE YDELSER
            </button>
          </div>
        )}

        {/* Services */}
        <div className="h-full w-1/2 flex flex-row gap-4">
          {isInitialLoading
            ? [...Array(2)].map((_, index) => <ServiceSkeleton key={index} />)
            : services.map((service) => {
                const imageSrc = `${BASE_API_IMAGE_URL}${service.image}`;

                return (
                  <div
                    key={service._id}
                    className="flex flex-1 flex-col overflow-hidden"
                  >
                    <div className="relative w-full aspect-square">
                      <Image
                        src={imageSrc}
                        alt={service.title}
                        fill
                        style={{ objectFit: "cover" }}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    <div className="p-4 flex flex-col gap-2 h-1/3">
                      <h2 className="text-xl font-bold text-green-700/60">
                        {service.title}
                      </h2>
                      <p className="text-sm text-gray-600">{service.content}</p>
                    </div>
                  </div>
                );
              })}
        </div>
      </section>

      {/* Carousel Section */}
      <section className="bg-success-700/60 saturate-250 w-full p-8 min-h-[400px]">
        {reviewsError ? (
          <GenericError
            message="Could not load customer reviews."
            isCritical={false}
          />
        ) : reviewsLoading ? (
          <ReviewCarouselSkeleton />
        ) : reviewsData && reviewsData.length > 0 ? (
          <Carousel items={reviewsData} />
        ) : (
          <div className="text-center text-white py-20">
            <p className="text-xl font-semibold">Ingen anmeldelser fundet.</p>
            <p className="text-sm opacity-80">
              Der er ingen kundeanmeldelser tilgængelige lige nu.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
