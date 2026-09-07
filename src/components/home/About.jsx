import React from "react";
import Image from "next/image";

export default function About() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* Image */}
                    <div className="relative order-2 lg:order-1">
                        <Image
                            src="https://res.cloudinary.com/druroxxha/image/upload/v1788768403/Gemini_Generated_Image_iuakfhiuakfhiuak_r8enf2.jpg"
                            alt="Roman Khan"
                            width={500}
                            height={600}
                            className="rounded-3xl shadow-2xl object-cover w-full h-[550px]"
                        />

                        <div className="absolute -bottom-5 -right-5 bg-white shadow-xl rounded-xl px-5 py-3">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                                <p className="font-semibold text-gray-700">
                                    Available for Freelance
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="order-1 lg:order-2">
                        <span className="text-blue-600 font-semibold uppercase tracking-widest">
                            About Me
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
                            Full Stack Developer
                        </h2>

                        <p className="text-lg text-gray-600 leading-8 mb-6">
                            Hi, I'm <strong>Roman Khan</strong>, a passionate
                            <strong> Full Stack Web Developer</strong> specializing in
                            building modern, scalable, and responsive web applications.
                            I have hands-on experience with the
                            <strong> MERN Stack, Next.js, Python Flask, Docker,
                                Git & GitHub</strong>.
                        </p>

                        <p className="text-lg text-gray-600 leading-8 mb-6">
                            I enjoy transforming ideas into real-world web
                            applications by developing secure REST APIs,
                            responsive user interfaces, authentication systems,
                            dashboards, and database-driven applications using
                            MongoDB and MySQL.
                        </p>

                        <p className="text-lg text-gray-600 leading-8 mb-8">
                            My goal is to write clean, maintainable code while
                            creating fast, user-friendly, and scalable
                            applications that provide an excellent user
                            experience.
                        </p>

                        {/* Skills */}
                        <div className="flex flex-wrap gap-3 mb-10">
                            {[
                                "React.js",
                                "Next.js",
                                "Node.js",
                                "Express.js",
                                "MongoDB",
                                "MySQL",
                                "Python",
                                "Flask",
                                "Docker",
                                "Git",
                                "GitHub",
                                "Tailwind CSS",
                            ].map((skill) => (
                                <span
                                    key={skill}
                                    className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white rounded-xl shadow-md p-6 text-center">
                                <h3 className="text-3xl font-bold text-blue-600">
                                    50+
                                </h3>
                                <p className="text-gray-600 mt-2">
                                    Projects Completed
                                </p>
                            </div>

                            <div className="bg-white rounded-xl shadow-md p-6 text-center">
                                <h3 className="text-3xl font-bold text-green-600">
                                    15+
                                </h3>
                                <p className="text-gray-600 mt-2">
                                    Technologies Learned
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}