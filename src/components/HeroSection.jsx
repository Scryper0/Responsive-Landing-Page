import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20">
      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
        VirtualR build tools{" "}
        <b className="bg-linear-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
          for developers
        </b>
      </h1>
      <p className="text-lg text-center mt-12 max-w-4xl">
        Empower your creativity and bring your VR app ideas to life with our
        intuitive development tool!
      </p>
      <div className="flex justify-center my-15">
        <a
          href="#"
          className="bg-linear-to-r from-orange-500 to-orange-800 py-3 px-4 rounded-md"
        >
          Start for free
        </a>
        <a href="" className="py-3 px-4 mx-3 rounded-md border">
          Documentations
        </a>
      </div>
      <div className="flex mt-10 justify-center">
        <video
          src={video1}
          autoPlay
          muted
          className="rounded-lg w-1/2 border border-orange-700 shadow-orange-400 mx-2 my-3"
        ></video>
        <video
          src={video2}
          autoPlay
          muted
          className="rounded-lg w-1/2 border border-orange-700 shadow-orange-400 mx-2 my-3"
        ></video>
      </div>
    </div>
  );
};

export default HeroSection;
