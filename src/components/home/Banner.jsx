import Link from "next/link";

const Banner = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/banner.jpg')",
                }}
            >
                <div className="absolute inset-0 bg-black/70"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
                <span className="inline-block px-4 py-2 mb-6 rounded-full bg-blue-600/20 border border-blue-500 text-blue-300">
                    🚀 Full Stack Developer
                </span>

                <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
                    Hi, I'm{" "}
                    <span className="text-blue-400">Roman Khan</span>
                </h1>

                <h2 className="mt-6 text-xl md:text-3xl font-medium text-gray-200">
                    MERN Stack | Next.js | Python Flask Developer
                </h2>

                <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-300 leading-8">
                    I build fast, scalable, and responsive web applications using{" "}
                    <span className="text-white font-semibold">
                        React.js, Next.js, Node.js, Express.js, MongoDB, MySQL, postgresql,
                        Python Flask, Docker, Git & GitHub
                    </span>.
                    Passionate about creating modern user experiences and clean,
                    maintainable backend architectures.
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap justify-center gap-3 mt-8">
                    {[
                        "React",
                        "Next.js",
                        "Node.js",
                        "Express",
                        "MongoDB",
                        "MySQL",
                        "PostgreSQL",
                        "Python",
                        "Flask",
                        "Docker",
                        "Git",
                        "GitHub",
                        "Tailwind CSS",
                    ].map((tech) => (
                        <span
                            key={tech}
                            className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm hover:bg-blue-600 transition"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Buttons */}
                <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">
                    <Link
                        href="/project"
                        className="px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-semibold"
                    >
                        🚀 View Projects
                    </Link>

                    <Link
                        href="/contact"
                        className="px-8 py-3 rounded-lg border border-white hover:bg-white hover:text-black transition font-semibold"
                    >
                        📩 Hire Me
                    </Link>
                </div>
            </div>

            {/* Scroll Down */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white">
                <i className="ri-arrow-down-line text-4xl"></i>
            </div>
        </section>
    );
};

export default Banner;