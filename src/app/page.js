import TrendingPlayer from "@/components/home/TrendingPlayer";
import TeamFeatures from "@/components/home/TeamFeatures";
import KeySeries from "@/components/home/KeySeries";
import Writter from "@/components/home/Writter";
import Edditor from "@/components/home/Edditor";
import Spotlight from "@/components/home/SpotLight";
import MostRead from "@/components/home/MostRead";
import PicData from "@/components/home/Photos";
import TopStories from "@/components/home/TopStories";
import QuickLinks from "@/components/home/QuickLinks";
import PlayList from "@/components/home/PlayList";
import OneThisDay from "@/components/home/OnThisDay";
import PakistanNews from "@/components/home/PakistanNews";
import NumberCrunching from "@/components/home/NumberCrunching";
import MatchCoverage from "@/components/home/MatchCoverage";

export default function Home() {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 mx-auto max-w-5xl m-0">
        <div className="lg:col-span-2">
          <MatchCoverage />
          <br/>
         <PakistanNews />
         <br/>
          <TopStories />
          <br/>
          <TrendingPlayer />
          <br/>
                    <Edditor />
                    <br/>
                      
                            <TeamFeatures />

                      <br/>
                            <Writter />

                      <br/>
                            <KeySeries />
                            <br/>
                             <Spotlight />
                      <br/>


        </div>
        <div className="lg:col-span-1 hidden lg:block">
          <NumberCrunching />
          <br/>
          <PlayList />
          <br/>
          <QuickLinks />
          <br/>
          <MostRead/>
          <br/>
                    <OneThisDay />

        </div>
      </div>

       

      
      

      <PicData />

       
    </>
  );
}
