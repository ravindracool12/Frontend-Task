import FloatingNav from "../components/FloatingNav";
import HeroVideo from "../components/HeroVideo";
import StatCards from "../components/StatCards";
import StorySection from "../components/StorySection";

export default function Home() {
  return (
    <>
      <FloatingNav />

      <HeroVideo />

      <StatCards />

      <StorySection
        title="Why This Property"
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
        description="A destination combining retail,
        entertainment, luxury experiences,
        dining, events, and hospitality."
      />
    </>
  );
}