import Github from "../assets/Github.png";
import LinkedIn from "../assets/LinkedIn.png";

function Footer() {
    return (
        <footer className="ml-[20%] mt-10 border-t border-gray-700 px-4 sm:px-6 py-6 max-sm:ml-[34%]">
            <div className="flex flex-col md:flex-row justify-between items-center gap-5 max-sm:gap-1">
                <p className="text-text-secondary text-xs sm:text-sm text-center md:text-left"> © {new Date().getFullYear()} Project Management SaaS. All rights reserved. </p>
                <div className="flex items-center gap-6">
                    <a href="https://github.com/KishanShriVathsen" target="_blank"  className="w-8 sm:w-9 hover_animation" > <img src={Github} alt="GitHub" className="w-full h-auto object-contain" /> </a>
                    <a href="https://www.linkedin.com/in/kishan-shri-vathsen-m-a20808391?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank"  className="w-8 sm:w-9 hover_animation" > <img src={LinkedIn} alt="LinkedIn" className="w-full h-auto object-contain" /> </a>
                </div>
            </div>
        </footer>
    );
}
export default Footer;