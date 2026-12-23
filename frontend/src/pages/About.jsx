
import HighLightText from "../Components/core/HomePage/HighLightText";
import BannerImage1 from "../assets/Images/aboutus1.webp";
import BannerImage2 from "../assets/Images/aboutus2.webp";
import BannerImage3 from "../assets/Images/aboutus3.webp";
import Quote from "../Components/core/AboutPage/Quote.jsx";
import FoundingStory from "../assets/Images/FoundingStory.png";
import StatsComponent from "../Components/core/AboutPage/Stats.jsx";
import LearningGrid from "../Components/core/AboutPage/LearningGrid.jsx";
import ContactFormSection from "../Components/core/AboutPage/ContactFormSection.jsx";
import ReviewSlider from "../Components/common/ReviewSlider.jsx";
import Footer from "../Components/common/Footer.jsx";

const About = () => {
    return (
        <div className="mx-auto mt-12 sm:mt-16 lg:mt-[100px] w-11/12 max-w-maxContent text-white">

            {/* Section 1 */}
            <section className="mb-16 sm:mb-20 lg:mb-28">

                <header className="flex flex-col items-center text-center">

                    <h1 className="max-w-4xl text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
                        Driving Innovation in Online Education For a
                        <HighLightText text={"Brighter Future"} />
                    </h1>

                    <p className="mt-5 max-w-3xl text-sm leading-6 text-richblack-300 sm:text-base sm:leading-7">
                        LearnMeet is the forefront of driving innovation in online education. We
                        are passionate about creating a brighter future by offering cutting edge corses.
                        leveraging emergent technologies, and nurturing a vibrant learning community.
                    </p>

                    <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                        <img
                            src={BannerImage1}
                            alt="Online learning"
                            className="h-56 w-full rounded-lg object-cover sm:h-64 lg:h-72"
                        />

                        <img
                            src={BannerImage2}
                            alt="Learning community"
                            className="h-56 w-full rounded-lg object-cover sm:h-64 lg:h-72"
                        />

                        <img
                            src={BannerImage3}
                            alt="Education and technology"
                            className="h-56 w-full rounded-lg object-cover sm:col-span-2 sm:h-64 lg:col-span-1 lg:h-72"
                        />

                    </div>

                </header>
            </section>

            {/* Section 2 */}
            <section className="mb-16 sm:mb-20 lg:mb-28">
                <Quote />
            </section>

            {/* Section 3 */}
            <section className="mb-16 sm:mb-20 lg:mb-28">

                <div className="flex flex-col gap-12">

                    {/* Founding Story */}
                    <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">

                        <div className="flex w-full flex-col gap-5 lg:w-1/2">

                            <h2 className="text-2xl font-semibold sm:text-3xl">
                                Our Founding Story
                            </h2>

                            <p className="text-sm leading-7 text-richblack-300 sm:text-base">
                                Our e-learning platform was born out of a shared vision and passion for
                                transforming education. it all began with the group of educations, technologists, and
                                lifelong learners who needs for accessible, and high quality learning opportunities
                                in a rapidly evolving digital world.
                            </p>

                            <p className="text-sm leading-7 text-richblack-300 sm:text-base">
                                As Experienced educators ourselves, we witnessed firsthand the limitations and
                                challenges of traditional education system. We believed that education should not be confined
                                to the walls of classroom or restricted by geographical boundaries. we envisioned a platform
                                that could bridge these gaps and empower individuals from all walks of life to unlock their full potential..
                            </p>

                        </div>

                        <div className="w-full lg:w-1/2">
                            <img
                                src={FoundingStory}
                                alt="LearnMeet founding story"
                                className="w-full rounded-lg object-cover"
                            />
                        </div>

                    </div>

                    {/* Vision and Mission */}
                    <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-2">

                        <div className="flex flex-col gap-4">

                            <h2 className="text-2xl font-semibold sm:text-3xl">
                                Our Vision
                            </h2>

                            <p className="text-sm leading-7 text-richblack-300 sm:text-base">
                                With this vision in mind, we set out a journey to create e-learning
                                platform that world revolutionize the way people learn. Our team of dedicated
                                expert work tirelessly to develop a robust and intuitive platform that combines
                                cutting-edge technology wit engaging content, fostering a dynamic and interactive
                                learning experience.
                            </p>

                        </div>

                        <div className="flex flex-col gap-4">

                            <h2 className="text-2xl font-semibold sm:text-3xl">
                                Our Mission
                            </h2>

                            <p className="text-sm leading-7 text-richblack-300 sm:text-base">
                                Our Mission goes beyond just delivering course online. We wanted to create a
                                vibrant community of learners, where individuals can connects, collaborate, learn
                                from one another. We believes that knowledge thrives in an environment of sharing
                                and dialogue. and we foster this spirit os collaboration through forums, live
                                sessions, and network opportunities.
                            </p>

                        </div>

                    </div>

                </div>
            </section>

            {/* Section 4 */}
            <section className="mb-16 sm:mb-20 lg:mb-28">
                <StatsComponent />
            </section>

            {/* Section 5 */}
            <section className="mx-auto mb-20 sm:mb-28 lg:mb-[140px] flex w-full flex-col items-center justify-center gap-8">

                <LearningGrid />

                <ContactFormSection />

            </section>

            {/* Section 6 */}
            <section className="mb-16 sm:mb-20 lg:mb-28">
                <ReviewSlider />
            </section>

            {/* Section 7 */}
            <Footer />

        </div>
    );
};

export default About;
