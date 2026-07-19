import { notFound } from "next/navigation";
import Link from "next/link";
import { BedDouble, Bath, Car, Ruler, PlayCircle, MapPin, GraduationCap, Footprints } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";
import ScheduleTourForm from "@/components/ScheduleTourForm";
import { properties, propertyPhotoQuery } from "@/lib/data";
import { getUnsplashPhotos, getPexelsVideo } from "@/lib/media";

export const revalidate = 86400;

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);
  if (!property) notFound();

  const similar = properties.filter((p) => p.slug !== property.slug).slice(0, 3);

  const galleryQueries = [
    propertyPhotoQuery(property),
    `${property.type} living room interior luxury`,
    `${property.type} kitchen interior luxury`,
    `${property.type} primary bedroom interior`,
    `${property.type} backyard pool luxury`,
  ];

  const [galleryPhotos, similarPhotos, tour] = await Promise.all([
    getUnsplashPhotos(galleryQueries),
    getUnsplashPhotos(similar.map((p) => propertyPhotoQuery(p))),
    getPexelsVideo(`${property.type} home tour walkthrough`),
  ]);

  const similarWithPhotos = similar.map((p, i) => ({ ...p, photo: similarPhotos[i] }));

  return (
    <>
      <Navbar />
      <main className="pt-24 bg-bone">
        {/* Hero gallery */}
        <section className="relative">
          <div className="grid grid-cols-1 grid-rows-1 md:grid-cols-4 md:grid-rows-2 gap-1.5 h-[300px] md:h-[560px]">
            <div className="relative h-full md:col-span-2 md:row-span-2 overflow-hidden">
              <PhotoPlaceholder src={galleryPhotos[0] ?? undefined} hue={property.hue} alt={property.address} priority />
            </div>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="relative h-full hidden md:block overflow-hidden">
                <PhotoPlaceholder
                  src={galleryPhotos[i + 1] ?? undefined}
                  hue={property.hue}
                  alt={`${property.address} photo ${i + 2}`}
                />
              </div>
            ))}
            <button className="absolute bottom-5 right-5 font-mono text-[11px] uppercase tracking-[0.06em] bg-ink/80 text-bone px-4 py-2.5 border border-line backdrop-blur">
              View all photos
            </button>
          </div>
        </section>

        <div className="max-w-wrap mx-auto px-6 md:px-12 py-14 grid lg:grid-cols-[1.6fr_1fr] gap-16">
          <div>
            {/* Summary */}
            <div className="flex flex-wrap justify-between items-start gap-4 mb-2">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-ember mb-2">
                  {property.status} · {property.type}
                </div>
                <h1 className="font-serif text-4xl md:text-5xl mb-2">${property.price.toLocaleString()}</h1>
                <p className="text-slate">{property.address}, {property.city}, {property.state}</p>
              </div>
            </div>

            <div className="flex gap-8 font-mono text-[13px] text-slate border-y border-line-dark py-5 my-8">
              <span className="flex items-center gap-2"><BedDouble size={16} /> {property.beds} beds</span>
              <span className="flex items-center gap-2"><Bath size={16} /> {property.baths} baths</span>
              <span className="flex items-center gap-2"><Car size={16} /> {property.garage} garage</span>
              <span className="flex items-center gap-2"><Ruler size={16} /> {property.sqft.toLocaleString()} sq ft</span>
            </div>

            {/* Description */}
            <div className="eyebrow mb-4">About This Home</div>
            <p className="text-[16px] leading-relaxed text-ink/80 mb-12 max-w-2xl">{property.description}</p>

            {/* Amenities */}
            <div className="eyebrow mb-4">Amenities</div>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mb-14">
              {property.amenities.map((a) => (
                <div key={a} className="flex items-center gap-2.5 text-[14px] text-ink/80">
                  <span className="w-1 h-1 rounded-full bg-brass" /> {a}
                </div>
              ))}
            </div>

            {/* Floor plan */}
            <div className="eyebrow mb-4">Floor Plan</div>
            <div className="bg-ink border border-line-dark p-10 mb-14 flex justify-center">
              <svg viewBox="0 0 400 260" className="w-full max-w-md" stroke="#d4b078" strokeWidth="1" fill="none">
                <rect x="20" y="20" width="360" height="220" />
                <line x1="180" y1="20" x2="180" y2="140" />
                <line x1="180" y1="140" x2="380" y2="140" />
                <line x1="280" y1="140" x2="280" y2="240" />
                <line x1="20" y1="180" x2="180" y2="180" />
                <text x="60" y="100" fill="#efe9de99" fontSize="11" fontFamily="monospace">PRIMARY SUITE</text>
                <text x="220" y="90" fill="#efe9de99" fontSize="11" fontFamily="monospace">LIVING</text>
                <text x="300" y="190" fill="#efe9de99" fontSize="11" fontFamily="monospace">KITCHEN</text>
                <text x="60" y="205" fill="#efe9de99" fontSize="11" fontFamily="monospace">GARAGE</text>
              </svg>
            </div>

            {/* Video tour */}
            <div className="eyebrow mb-4">Video Tour</div>
            <div className="relative h-72 mb-14 overflow-hidden border border-line-dark group cursor-pointer bg-ink">
              {tour.video ? (
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  src={tour.video}
                  poster={tour.poster ?? undefined}
                  muted
                  loop
                  playsInline
                  controls
                />
              ) : (
                <>
                  <PhotoPlaceholder hue={property.hue} label="Video tour placeholder" alt="Video tour" />
                  <div className="absolute inset-0 bg-ink/30 flex items-center justify-center">
                    <PlayCircle size={64} className="text-bone/90 group-hover:scale-110 transition-transform" />
                  </div>
                </>
              )}
            </div>

            {/* Map */}
            <div className="eyebrow mb-4">Location</div>
            <div className="relative h-72 mb-14 bg-ink border border-line-dark overflow-hidden">
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(239,233,222,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(239,233,222,0.06) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                <MapPin size={26} className="text-brass-bright" fill="#b4915a" />
              </div>
              <span className="absolute bottom-4 left-4 font-mono text-[10px] text-bone/40 uppercase tracking-[0.08em]">
                {property.lat.toFixed(3)}, {property.lng.toFixed(3)} · connect Mapbox/Google Maps for live view
              </span>
            </div>

            {/* Schools + walk score */}
            <div className="grid sm:grid-cols-2 gap-10 mb-4">
              <div>
                <div className="eyebrow mb-4">Nearby Schools</div>
                <div className="flex flex-col gap-3">
                  {property.schools.map((s) => (
                    <div key={s.name} className="flex items-center justify-between border-b border-line-dark pb-3">
                      <span className="flex items-center gap-2 text-[14px]"><GraduationCap size={15} className="text-ember" /> {s.name}</span>
                      <span className="font-mono text-[12px] text-slate">{s.rating}/10 · {s.distanceMi} mi</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="eyebrow mb-4">Walk Score</div>
                <div className="flex items-center gap-4 border border-line-dark p-6">
                  <Footprints size={28} className="text-ember" />
                  <div>
                    <div className="font-serif text-3xl">{property.walkScore}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate">
                      {property.walkScore > 70 ? "Very Walkable" : property.walkScore > 40 ? "Somewhat Walkable" : "Car-Dependent"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar: schedule a tour */}
          <aside className="lg:sticky lg:top-28 h-fit bg-ink text-bone p-8 border border-line">
            <h3 className="font-serif text-2xl mb-2">Schedule a private tour</h3>
            <p className="text-bone/60 text-[13px] mb-6">
              A Dallas Albert advisor will confirm your appointment within one business day.
            </p>
            <ScheduleTourForm propertyAddress={property.address} />
          </aside>
        </div>

        {/* Similar properties */}
        <section className="py-24 bg-ink">
          <div className="max-w-wrap mx-auto px-6 md:px-12">
            <div className="eyebrow mb-4">You May Also Like</div>
            <h2 className="font-serif text-[clamp(28px,3.4vw,42px)] text-bone mb-12">Similar properties</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarWithPhotos.map((p, i) => (
                <PropertyCard property={p} index={i} key={p.slug} />
              ))}
            </div>
            <Link
              href="/#properties"
              className="inline-block mt-10 font-mono text-[12px] uppercase tracking-[0.08em] text-bone/60 hover:text-brass-bright border-b border-transparent hover:border-brass-bright"
            >
              ← Back to all listings
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
