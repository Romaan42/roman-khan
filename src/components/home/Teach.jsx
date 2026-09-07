import React from "react";
import {
    FaHtml5,
    FaCss3Alt,
    FaReact,
    FaNodeJs,
    FaDocker,
    FaGitAlt,
    FaGithub,
    FaPython,
} from "react-icons/fa";

import {
    RiJavascriptFill,
    RiNextjsFill,
} from "react-icons/ri";

import {
    SiExpress,
    SiMongodb,
    SiMysql,
    SiPostgresql,
    SiFlask,
    SiTailwindcss,
} from "react-icons/si";

export default function Teach() {
    const technologies = [
        {
            name: "HTML5",
            icon: <FaHtml5 className="text-orange-500 text-5xl" />,
        },
        {
            name: "CSS3",
            icon: <FaCss3Alt className="text-blue-500 text-5xl" />,
        },
        {
            name: "JavaScript",
            icon: <RiJavascriptFill className="text-yellow-400 text-5xl" />,
        },
        {
            name: "React.js",
            icon: <FaReact className="text-sky-500 text-5xl" />,
        },
        {
            name: "Next.js",
            icon: <RiNextjsFill className="text-black text-5xl" />,
        },
        {
            name: "Node.js",
            icon: <FaNodeJs className="text-green-600 text-5xl" />,
        },
        {
            name: "Express.js",
            icon: <SiExpress className="text-gray-800 text-5xl" />,
        },
        {
            name: "MongoDB",
            icon: <SiMongodb className="text-green-500 text-5xl" />,
        },
        {
            name: "MySQL",
            icon: <SiMysql className="text-blue-600 text-5xl" />,
        },
        {
            name: "PostgreSQL",
            icon: <SiPostgresql className="text-blue-700 text-5xl" />,
        },
        {
            name: "Python",
            icon: <FaPython className="text-yellow-500 text-5xl" />,
        },
        {
            name: "Flask",
            icon: <SiFlask className="text-gray-700 text-5xl" />,
        },
        {
            name: "Tailwind CSS",
            icon: <SiTailwindcss className="text-cyan-400 text-5xl" />,
        },
        {
            name: "Docker",
            icon: <FaDocker className="text-blue-500 text-5xl" />,
        },
        {
            name: "Git",
            icon: <FaGitAlt className="text-orange-600 text-5xl" />,
        },
        {
            name: "GitHub",
            icon: <FaGithub className="text-gray-900 text-5xl" />,
        },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-14">
                    <span className="text-blue-600 font-semibold uppercase tracking-widest">
                        My Expertise
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                        Technologies I Work With
                    </h2>

                    <p className="max-w-3xl mx-auto mt-5 text-lg text-gray-600 leading-8">
                        I build modern, scalable, and high-performance web applications
                        using the latest frontend, backend, databases, and development
                        tools.
                    </p>
                </div>

                {/* Technology Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-8">

                    {technologies.map((tech, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center"
                        >
                            <div className="flex justify-center mb-5">
                                {tech.icon}
                            </div>

                            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition">
                                {tech.name}
                            </h3>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}