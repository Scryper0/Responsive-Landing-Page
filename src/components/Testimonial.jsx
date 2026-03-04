import { testimonials } from "../constants";

const Testimonial = () => {
  return (
    <>
      <div className="mt-20 tracking-wide">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-15 lg:my-20">
          What People Are{" "}
          <b className="bg-linear-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            Saying
          </b>
        </h2>
        <div className="flex flex-wrap justify-center">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="w-full sm:w-1/2 lg:w-1/3 px-4 py-2">
              <div className="bg-neutral rounded-md p-6 text-md border border-neutral-700 bg-neutral-900 font-thin">
                <p>{testimonial.text}</p>
                <div className="flex mt-8 flex-start">
                  <img
                    className="w-12 h-12 mr-5 rounded-full border border-neutral-300"
                    src={testimonial.image}
                    alt={testimonial.user}
                  />
                  <div>
                    <h6>{testimonial.user}</h6>
                    <span className="text-sm font-normal italic text-neutral-600">
                      {testimonial.company}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Testimonial;
