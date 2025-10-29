import Header from "./components/Header";
import Banner from "./components/Banner";
import RightSide from "./components/Left";
import LeftSide from "./components/Right";
import Main from "./components/Main";
import Low from "./components/Low";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="grid grid-cols-[200px_1fr_200px] grid-rows-[35px_30px_1fr_30px_400px] gap-4">
      <div className="col-span-3">
        <Header />
      </div>
      <div className="col-span-1 row-span-5">
        <RightSide />
      </div>
      <div>
        <Banner />
      </div>
      <div className="col-span-1 row-span-5">
        <LeftSide />
      </div>
      <div className="row-span-3 col-span-1">
        <Main />
      </div>
      <div>
        <Low />
      </div>
      <div className="col-span-3">
        <Footer />
      </div>
    </div>
  );
}
