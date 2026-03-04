import { features } from "../constants";

const Feature = () => {
  return (
    <>
      <div className="flex flex-col items-center mt-20 lg:mt-20">
        <p className="text-orange-500 font-bold border border-taupe-900 px-4 py-1 rounded-xl bg-taupe-900">
          FEATURE
        </p>
        <h1 className="mt-10 text-2xl sm:text-4xl lg:text-5xl text-center tracking-wide">
          Easily build{" "}
          <b className="bg-linear-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            your code
          </b>
        </h1>
      </div>
      <div className="flex flex-wrap mt-20 lg:mt-20">
        {features.map((feature, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/3">
            <div className="flex">
              <div className="flex mx-6 h-10 w-10 p-2 bg-neutral-800 text-orange-700 justify-center items-center rounded-full">
                {feature.icon}
              </div>
              <div>
                <h5 className="mt-2 mb-5 text-xl">{feature.text}</h5>
                <p className="text-md mb-20 text-neutral-500">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Feature;
