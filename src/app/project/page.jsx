import Image from "next/image";
import React from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

function page() {
    const projects = [
        {
            id: 1,
            name: "Khybercraft | Ecommerce website",
            detail: "Charsadda wall chapal selling website for my friend",
            used: ["Next.js", "Mongodb", "Tailwind", "cloudinary", "JWT", "vercel"],
            link: "https://khybercraft.com",
            image: "https://res.cloudinary.com/druroxxha/image/upload/v1788766567/Screenshot_2026-09-07_073436_ylg9cb.png",
            github: "https://github.com/Romaan42/khybercraft"
        },
        {
            id: 2,
            name: "optiko | glasses selling Ecommerce Store",
            detail: "Glasses selling website for eeman optiko",
            used: ["Next.js", "Mongodb", "Tailwind", "cloudinary", "JWT", "vercel"],
            link: "https://optiko.vercel.app",
            image: "https://res.cloudinary.com/druroxxha/image/upload/v1788766578/Screenshot_2026-09-07_073517_n1yyiy.png",
            github: "https://github.com/Romaan42/optiko"
        },
        {
            id: 3,
            name: "Students managment system",
            detail: "Student Mangagment system for handle students Fees etc",
            used: ["Next.js", "mysql", "Tailwind", "JWT", "vercel"],
            link: "https://ilhamdogar.vercel.app/",
            image: "https://res.cloudinary.com/druroxxha/image/upload/v1788766369/Screenshot_2026-09-07_072313_viwtvi.png",
            github: "https://github.com/Romaan42/ilham"
        },
        {
            id: 4,
            name: "Grocery Ordering System",
            detail: "Developed for Order City Grocery Ordering",
            used: ["Next.js", "TaiwindCSS", "Mongodb", "JWT", "vercel"],
            link: "https://grocery-nextjs-mu.vercel.app/",
            image: "https://res.cloudinary.com/druroxxha/image/upload/v1788766392/Screenshot_2026-09-07_072614_ogjzxz.png",
            github: "https://github.com/Romaan42/grocery-nextjs"
        },
    ]
    return (
        <main>
            <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-32 mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">My Projects</h1>
                    <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
                        Explore my latest web development projects showcasing React.js,
                        JavaScript, and modern frontend technologies.
                    </p>
                </div>
            </section>
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Featured Projects
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Here are some of my recent projects that demonstrate my skills in
                            React.js, JavaScript, and modern web development.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <div key={project.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                <div className="relative">
                                    <Image
                                        alt={project.name}
                                        width={200}
                                        height={50}
                                        className="w-full h-48 object-contain object-center"
                                        src={project.image}
                                    />
                                    <div className="absolute top-4 right-4 flex space-x-2">
                                        <a
                                            href={project.link} target="_blank"
                                            className="bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                                        >
                                            <div className="w-5 h-5 flex items-center justify-center">
                                                <FiArrowUpRight className="ri-external-link-line text-gray-700" />
                                            </div>
                                        </a>
                                        <a
                                            href={project.github} target="_blank"
                                            className="bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-shadow cursor-pointer  "
                                        >
                                            <div className="w-5 h-5 flex items-center justify-center">
                                                <FaGithub className="ri-github-line text-gray-700 " />
                                            </div>
                                        </a>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        {project.name}
                                    </h3>
                                    <p className="text-gray-600 mb-4">
                                        {project.detail}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.used.map((val, i) => (
                                            <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                                                {val}
                                            </span>
                                        ))}


                                    </div>
                                    <div className="flex space-x-4">
                                        <a
                                            href={project.link} target="_blank"
                                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-center font-semibold transition-colors cursor-pointer whitespace-nowrap"
                                        >
                                            Live Demo
                                        </a>
                                        <a
                                            href={project.github} target="_blank"
                                            className="flex-1 border border-gray-300 hover:border-gray-400 text-gray-700 py-2 px-4 rounded-lg text-center font-semibold transition-colors cursor-pointer whitespace-nowrap"
                                        >
                                            View Code
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default page;
