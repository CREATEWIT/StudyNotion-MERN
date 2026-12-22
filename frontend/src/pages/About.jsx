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
const About = ()=>{
    return(
        <div className="mx-auto text-white mt-[100px] w-11/12 max-w-maxContent">
            {/* Section1 */}
            <section>
                <div>
                    <header className="flex flex-col ">
                        Driving Innovation in Online Education For a 
                        <HighLightText text={"Brighter Future"}/>
                        <p>LearnMeet is the forefront of driving innovation in online education. We
                            are passionate about creating a brighter future by offering cutting edge corses.
                            leveraging emergent technologies, and nurturing a vibrant learning community.
                        </p>

                        <div className="flex flex-row justify-center gap-3">
                            <img src={BannerImage1}/>
                            <img src={BannerImage2}/>
                            <img src={BannerImage3}/>
                            
                        </div>
                    </header>
                </div>
            </section>


            {/* Section2 */}
            <section>
                <Quote/>
            </section>

            {/* Section3 */}
            
            <section>
                <div className="flex flex-col">

                    {/* FoundingStory Div */}
                    <div className="flex flex-row">
                        {/* FoundingStory Left Box */}
                        <div>
                            <h1>
                                Our Founding Story
                            </h1>
                            <p>
                                Our e-learning platform was born out of a shared vision and passion for 
                                transforming education. it all began with the group of educations, technologists, and 
                                lifelong learners who needs for accessible, and high quality learning opportunities 
                                in a rapidly evolving digital world. 
                            </p>
                            <p>
                                As Experienced educators ourselves, we witnessed firsthand the limitations and 
                                challenges of traditional education system.  We believed that education should not be confined
                                to the walls of classroom or restricted by geographical boundaries. we envisioned a platform 
                                that could bridge these gaps and empower individuals from all walks of life to unlock their full potential..
                            </p>
                        </div>

                        {/* FoundingStory right box */}
                        <div>
                            <img  src={FoundingStory}/>
                        </div>
                    </div>

                    {/* Vision and Mission Div */}
                    <div className="flex flex-row ">
                        {/* Left Div */}
                        <div className="flex flex-col">
                            <h1>
                                Our Vision
                            </h1>
                            <p>
                                With this vision in mind, we set out a journey to create e-learning 
                                platform that world revolutionize the way people learn. Our team of dedicated 
                                expert work tirelessly  to develop a robust and intuitive platform that combines
                                cutting-edge technology wit engaging content, fostering a dynamic and interactive 
                                learning experience. 
                            </p>
                        </div>

                        {/* Right Div */}
                        <div>
                            <h1>
                                Our Mission
                            </h1>
                            <p>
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

            {/* Section4 */}
            <StatsComponent/>

            {/* Section5 */}
            <section className=" mx-auto flex flex-col items-center justify-center gap-5 mb-[140px]">
                <LearningGrid/>
                <ContactFormSection/>
            </section>

            {/* Review slider  section 6*/}
            <section>
                <div>
                    <ReviewSlider/>
                </div>
            </section>

            {/* Footer Section 7 */}
            <Footer/>
        </div>
    )
}

export default About