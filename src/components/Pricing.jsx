import { CheckCircle2 } from "lucide-react";
import { pricingOptions } from "../constants";

const Pricing = () => {
  return (
    <>
      <div className="mt-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wide">
          <b className="bg-linear-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            Pricing
          </b>
        </h2>
        <div className="flex flex-wrap justify-center">
          {pricingOptions.map((option, index) => (
            <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-2">
              <div className="p-10 border border-neutral-700 rounded-xl">
                <p className="text-3xl mb-5 items-center flex font-semibold">
                  {option.title}
                  {option.title === "Pro" && (
                    <span className="ml-5 text-sm bg-orange-500 text-white px-3 py-1 rounded-full">
                      Popular
                    </span>
                  )}
                </p>
                <p className="mb-8">
                  <span className="text-3xl mt-6 mr-2">{option.price}</span>
                  <span className="text-neutral-500 tracking-tight">
                    / month
                  </span>
                </p>
                <ul>
                  {option.features.map((feature, index) => (
                    <li key={index} className="mt-8 flex items-center">
                      <CheckCircle2 />
                      <span className="ml-3">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className="inline-flex justify-center items-center text-center w-full h-12 p-5 mt-10 tracking-tight text-xl hover:bg-orange-600 border border-orange-900 rounded-lg transition duration-200"
                >
                  Subscribe
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Pricing;
