import {
  ContactBand,
  FeatureGrid,
  FinderTiles,
  HeroBanner,
  OverlapFeature,
  SplitFeature,
  SpotlightBand,
  WorkBand,
} from "@/components/home/sections";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <SplitFeature />
      <OverlapFeature />
      <SpotlightBand />
      <FeatureGrid />
      <WorkBand />
      <FinderTiles />
      <ContactBand />
    </>
  );
}
