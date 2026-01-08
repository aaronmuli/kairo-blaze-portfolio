import { AiFillSpotify } from "react-icons/ai";
import { SiApplemusic } from "react-icons/si";
import { ImSoundcloud } from "react-icons/im";
import { IoLogoYoutube } from "react-icons/io5";
import { IoPlayCircleOutline, IoMusicalNotesOutline, IoPhonePortraitOutline } from "react-icons/io5";
import "./Home.css";

const Home = () => {
    return (
        <>
            <section className="realative grid grid-cols-1 md:grid-cols-2 h-screen w-full">
                <div className="hero-img flex flex-col gap-3 justify-center items-center h-full relative">
                    <div className="hero-overlay-right absolute w-full h-full"></div>
                    <div className="absolute flex flex-col gap-5 text-center px-6">
                        <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl">Kairo Blaze</h1>
                        <p className="font-light sm:font-medium text-white text-md sm:text-xl">Producer • Artist • Sonic Architect</p>
                    </div>
                </div>
                <div className="relative flex flex-col justify-center items-center h-full">
                    <div className="absolute hero-overlay-left w-full h-full"></div>
                    <div className="absolute flex flex-col gap-5 justify-center items-center w-full px-3 md:px-2 md:w-[80%] h-full">
                        <button className="glow-button flex flex-row items-center justify-center gap-2 text-white"><IoPlayCircleOutline size={30}/> Listen Now</button>
                        <button className="glow-button flex flex-row items-center justify-center gap-2 text-white transparent-btn"><IoMusicalNotesOutline size={25}/> Latest Release</button>
                        <button className="transparent-btn glow-button flex flex-row items-center justify-center gap-2 text-white"><IoPhonePortraitOutline size={25}/> Book / Contact</button>
                        <div className="flex md:hidden gap-3 mt-3 justify-center items-center">
                            <div id="spotify" className="icon-wrapper">
                                <AiFillSpotify size={30} className="icon" />
                            </div>
                            <div id="appleMusic" className="icon-wrapper">
                                <SiApplemusic size={22} className="icon"/>
                            </div>
                            <div id="soundCloud" className="icon-wrapper">
                                <ImSoundcloud size={30} className="icon"/>
                            </div>
                            <div id="youtube" className="icon-wrapper">
                                <IoLogoYoutube size={28} className="icon"/>
                            </div>
                        </div>
                        <div className="hidden md:flex gap-3 mt-5 justify-center items-center">
                            <div id="spotify" className="icon-wrapper">
                                <AiFillSpotify size={35} className="icon" />
                            </div>
                            <div id="appleMusic" className="icon-wrapper">
                                <SiApplemusic size={32} className="icon"/>
                            </div>
                            <div id="soundCloud" className="icon-wrapper">
                                <ImSoundcloud size={40} className="icon"/>
                            </div>
                            <div id="youtube" className="icon-wrapper">
                                <IoLogoYoutube size={38} className="icon"/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bouncing-record absolute z-60 top-[85%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                        height="800px"
                        width="800px"
                        version="1.1"
                        id="Capa_1"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        viewBox="0 0 55.334 55.334"
                        xmlSpace="preserve"
                    >
                        <g>
                        <g>
                            <circle 
                            style={{ fill: "#1f0d00" }} 
                            cx="27.667" 
                            cy="27.667" 
                            r="3.618" 
                            />
                            <path
                            style={{ fill: "#1f0d00" }}
                            d="M27.667,0C12.387,0,0,12.387,0,27.667s12.387,27.667,27.667,27.667s27.667-12.387,27.667-27.667
                                S42.947,0,27.667,0z M17.118,6.881c3.167-1.61,6.752-2.518,10.549-2.518c0.223,0,0.444,0.003,0.665,0.009
                                c0.367,0.01,0.619,0.922,0.564,2.025l-0.282,5.677c-0.055,1.103-0.289,1.986-0.523,1.979c-0.141-0.004-0.282-0.006-0.424-0.006
                                c-1.997,0-3.894,0.43-5.603,1.202c-1.007,0.455-2.212,0.184-2.774-0.767l-2.896-4.897C15.832,8.634,16.133,7.382,17.118,6.881z
                                M15.986,17.295l-4.278-3.742c-0.832-0.727-0.918-1.994-0.119-2.756c0.019-0.018,0.037-0.035,0.057-0.053
                                c0.802-0.76,2.059-0.605,2.737,0.266l3.494,4.484c0.679,0.871,0.837,1.889,0.391,2.314C17.821,18.235,16.818,18.022,15.986,17.295
                                z M17.877,27.667c0-5.407,4.383-9.79,9.79-9.79s9.79,4.383,9.79,9.79s-4.383,9.79-9.79,9.79S17.877,33.074,17.877,27.667z
                                M38.17,48.476c-3.156,1.596-6.725,2.495-10.503,2.495c-0.248,0-0.495-0.004-0.741-0.011c-0.409-0.013-0.692-0.929-0.632-2.032
                                l0.31-5.676c0.061-1.103,0.322-1.981,0.586-1.972c0.158,0.005,0.317,0.008,0.477,0.008c1.834,0,3.582-0.362,5.179-1.018
                                c1.022-0.42,2.275-0.144,2.877,0.782l3.101,4.77C39.426,46.747,39.156,47.977,38.17,48.476z M43.619,44.656
                                c-0.766,0.72-2.005,0.551-2.703-0.305l-3.59-4.407c-0.698-0.856-0.876-1.848-0.435-2.255c0.442-0.407,1.443-0.179,2.274,0.549
                                l4.28,3.744C44.277,42.709,44.386,43.936,43.619,44.656z"
                                stroke="#ff6a00" strokeWidth={"1px"}
                            />
                        </g>
                        </g>
                    </svg>
                </div>
            </section>
        </>
    );
}

export default Home;