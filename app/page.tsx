import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import FeaturedListings from "@/components/FeaturedListings";
import MapSection from "@/components/MapSection";
import MarketInsights from "@/components/MarketInsights";
import Communities from "@/components/Communities";
import Agents from "@/components/Agents";
import TrustSection from "@/components/TrustSection";
import Testimonials from "@/components/Testimonials";
import MortgageCalculator from "@/components/MortgageCalculator";
import Blog from "@/components/Blog";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { SearchFiltersProvider } from "@/lib/SearchContext";
import { properties, communities, blogPosts, propertyPhotoQuery, communityPhotoQuery } from "@/lib/data";
import { getUnsplashPhoto } from "@/lib/media";

export const revalidate = 86400;

export default async function Home() {
  const [propertyPhotos, communityPhotos, blogPhotos] = await Promise.all([
    Promise.all(properties.map((p) => getUnsplashPhoto(propertyPhotoQuery(p)))),
    Promise.all(communities.map((c) => getUnsplashPhoto(communityPhotoQuery(c.name)))),
    Promise.all(blogPosts.map((b) => getUnsplashPhoto(b.query))),
  ]);

  const propertiesWithPhotos = properties.map((p, i) => ({ ...p, photo: propertyPhotos[i] }));
  const communitiesWithPhotos = communities.map((c, i) => ({ ...c, photo: communityPhotos[i] }));
  const postsWithPhotos = blogPosts.map((b, i) => ({ ...b, photo: blogPhotos[i] }));

  return (
    <SearchFiltersProvider initialProperties={propertiesWithPhotos}>
      <Navbar />
      <main>
        <Hero />
        <SearchBar />
        <FeaturedListings />
        <MapSection />
        <MarketInsights />
        <Communities communities={communitiesWithPhotos} />
        <Agents />
        <TrustSection />
        <Testimonials />
        <MortgageCalculator />
        <Blog posts={postsWithPhotos} />
        <ContactForm />
      </main>
      <Footer />
    </SearchFiltersProvider>
  );
}
