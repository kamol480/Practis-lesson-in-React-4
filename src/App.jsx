import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import logo from "../src/assets/ToyStore.svg";
import logo2 from "../src/assets/Frame (50).svg";
import logo3 from "../src/assets/IMAGE (29).svg";
import logo4 from "../src/assets/IMAGE (30).svg";
import logo5 from "../src/assets/Frame (51).svg";
import logo6 from "../src/assets/Frame (52).svg";
import logo7 from "../src/assets/IMAGE (31).svg";
import logo8 from "../src/assets/Frame (53).svg";
import logo9 from "../src/assets/Frame (54).svg";

import Card1 from "./componets/card1";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="body">
        <div>
          <nav className="flex justify-between pt-[20px] p-[60px]">
            <div className="flex gap-[50px]">
              <img src={logo} alt="" />
              <p>Catalog</p>
              <p>Delivery</p>
              <p>About</p>
              <p>Contacts</p>
            </div>
            <div className="flex gap-[30px]">
              <p>Cart</p>
              <button>
                <i class="fa-solid fa-cart-shopping"></i>{" "}
              </button>
              <img src={logo2} alt="" />
            </div>
          </nav>
        </div>
        <div className="Container flex items-center justify-center">
          <div className="text-center bg-[white] w-[500px] h-[270px] rounded-[10px]">
            <div className="pt-[50px]">
              <p className="text-[yellow]">Say Hello to ToyStore!</p>
              <h1 className="text-[30px]">
                Free Ecommerce Template <br /> for Webflow
              </h1>
              <button className="w-[150px] bg-[#A5C926] h-[40px] rounded-2xl text-[white] mt-[20px]">
                Open Catalog
              </button>
            </div>
          </div>
        </div>
        <header className="pt-[100px] flex justify-evenly">
          <div className="bg-[#FFC12C] w-[570px] h-[188px] flex rounded-[14px]">
            <img className="h-[200px]" src={logo3} alt="" />
            <div className="p-[50px]">
              <h1 className="text-[28px] text-white">Stuffed Animals</h1>
              <button className="w-[100px] h-[35px] bg-[white] rounded-[14px]">
                Shop Now
              </button>
            </div>
          </div>
          <div className="bg-[#FB416B] w-[570px] h-[188px] flex flex-row-reverse rounded-[14px]">
            <img className="h-[200px]" src={logo4} alt="" />
            <div className="p-[50px]">
              <h1 className="text-[28px] text-white">Wooden Toys</h1>
              <button className="w-[100px] h-[35px] bg-[white] rounded-[14px]">
                Shop Now
              </button>
            </div>
          </div>
        </header>
        <section className="pt-[100px]">
          <div className="flex justify-between p-[30px]">
            <p className="text-[28px]">Stuffed Animals</p>
            <p>
              See All Toys{" "}
              <span>
                <i class="fa-solid fa-arrow-right"></i>
              </span>
            </p>
          </div>
          <img className="w-[100%] mt-[30px]" src={logo5} alt="" />
        </section>
        <section className="">
          <button className="btnAdd">+ NEW USER</button> <br />
          <input
            type="text"
            placeholder="Search..."
            className="border mt-[100px] ml-[350px] rounded-md w-[300px] px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <div className="flex justify-evenly pt-[100px]">
            <Card1 />
          </div>
        </section>
        <section className="pt-[100px]">
          <div className="flex justify-between p-[30px]">
            <p className="text-[28px]">Wooden Toys</p>
            <p>
              See All Toys{" "}
              <span>
                <i class="fa-solid fa-arrow-right"></i>
              </span>
            </p>
          </div>
          <img className="w-[100%] mt-[30px]" src={logo5} alt="" />
        </section>
        <section className="">
          <div className="flex justify-evenly pt-[100px]">
            <Card1 />
          </div>
        </section>
        <section className="Sec ml-[50px] mt-[100px]">
          <div className="">
            <h1>About The Shop</h1>
            <p className="text-[36px]">Watch Our Story</p>
            <p>
              There is no magic formula to write perfect ad copy. It is based on
              a number of factors, including ad placement, <br /> demographic,
              even the consumer’s mood.
            </p>
            <img className="ml-[700px]" src={logo6} alt="" />
          </div>
        </section>
        <div className="pt-[100px] text-center">
          <h1 className="text-[#A5C926]">Made for Webflow</h1>
          <p className="text-[31px]">
            Simple & Colorful Ecommerce <br /> Template for Your Business
          </p>
        </div>
        <div className="flex items-center justify-center mt-[100px] ">
          <div className="">
            <p className="text-[31px]">Available for FREE!</p>
            <p>
              A successful marketing plan relies heavily on the pulling-power of{" "}
              <br />
              advertising copy. Writing result-oriented ad copy is difficult, as{" "}
              <br />
              it must appeal to, entice, and convince consumers to take action.{" "}
              <br />
              There is no magic formula to write perfect ad copy
            </p>
            <button className="w-[130px] h-[30px] bg-[#A5C926] rounded-2xl text-[white] text-[12px] ">
              GET IT NOW!
            </button>
          </div>
          <div className="ml-[120px]">
            <img src={logo7} alt="" />
          </div>
        </div>
        <div className="">
          <img className="ml-[200px] mt-[100px]" src={logo8} alt="" />
        </div>
        <div className="text-center p-[100px]">
          <p className="text-[#A5C926] pt-[10px]">@ElasticThemes</p>
          <h1 className="text-[31px] pt-[10px]">We're on Instagram!</h1>
          <img className="ml-[100px] pt-[10px]" src={logo9} alt="" />
          <button className="w-[130px] h-[30px] mt-[20px] bg-[#A5C926] rounded-2xl text-[white] text-[12px] ">
            See More Photos
          </button>
        </div>

        <footer className="bg-lime-500 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">ToyStore</h1>
            </div>
            <nav className="flex space-x-6">
              <a>Home</a>
              <a>Catalog</a>
              <a>Delivery</a>
              <a>About</a>
              <a>Contacts</a>
            </nav>
            <div className="flex space-x-4">
              <i className="fab fa-twitter"></i>
              <i className="fab fa-facebook"></i>
              <i className="fab fa-instagram"></i>
              <i className="fab fa-pinterest"></i>
              <i className="fab fa-youtube"></i>
            </div>
          </div>
          <div className="border-t border-white/20 mt-6 pt-4 flex justify-between items-center text-sm text-white/80">
            <p>
              Created with love by{" "}
              <span className="font-medium">Elastic Themes</span>
            </p>
            <div className="flex space-x-4">
              <span>Powered by Webflow</span>
              <span>Style Guide</span>
              <span>Licensing</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
