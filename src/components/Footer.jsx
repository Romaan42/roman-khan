import Link from "next/link";
import {
    FaFacebookF,
    FaGithub,
    FaLinkedinIn,
    FaTwitter,
    FaWhatsapp,
} from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

export default function Footer() {
    const year = new Date().getFullYear();

    const socials = [
        {
            icon: <FaLinkedinIn />,
            link: "https://www.linkedin.com/in/romaan-khan/",
        },
        {
            icon: <FaGithub />,
            link: "https://github.com/Romaan42",
        },
        {
            icon: <FaTwitter />,
            link: "https://x.com/romaan4103",
        },
        {
            icon: <IoMdMail />,
            link: "mailto:romaan4244@gmail.com",
        },
        {
            icon: <FaWhatsapp />,
            link: "https://wa.me/923416479008",
        },
        {
            icon: <FaFacebookF />,
            link: "https://www.facebook.com/roman.khan.538556",
        },
    ];

    return (
        <footer className="bg-slate-950 text-gray-300">
            <div className="max-w-7xl mx-auto px-6 py-14">

                <div className="grid md:grid-cols-3 gap-10">

                    {/* About */}
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-4">
                            Roman Khan
                        </h2>

                        <p className="leading-7 text-gray-400">
                            Full Stack Developer specializing in
                            <span className="text-white font-medium">
                                {" "}MERN Stack, Next.js, Python Flask, Docker,
                                PostgreSQL, MySQL
                            </span>{" "}
                            and modern web technologies. Passionate about building fast,
                            secure and scalable web applications.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            <li>
                                <Link href="/" className="hover:text-blue-400 transition">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link href="/about" className="hover:text-blue-400 transition">
                                    About
                                </Link>
                            </li>

                            <li>
                                <Link href="/project" className="hover:text-blue-400 transition">
                                    Projects
                                </Link>
                            </li>

                            <li>
                                <Link href="/contact" className="hover:text-blue-400 transition">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-5">
                            Connect With Me
                        </h3>

                        <div className="flex flex-wrap gap-4">

                            {socials.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 hover:scale-110 duration-300 flex items-center justify-center text-xl"
                                >
                                    {social.icon}
                                </a>
                            ))}

                        </div>

                        <p className="mt-6 text-gray-400 text-sm">
                            Let's build something amazing together 🚀
                        </p>
                    </div>
                </div>

                {/* Bottom */}

                <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">

                    <p className="text-sm text-gray-500 text-center">
                        © {year} <span className="text-white">Roman Khan</span>. All Rights Reserved.
                    </p>

                    <p className="text-sm text-gray-500 mt-3 md:mt-0">
                        Built with ❤️ using Next.js & Tailwind CSS
                    </p>

                </div>
            </div>
        </footer>
    );
}