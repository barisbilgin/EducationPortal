import React from 'react';

const LandingPage = () => {
    return (
        <div className="min-h-screen">
            {/* Navigation */}
            <nav className="glass-panel sticky top-4 mx-4 z-50 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-white">
                        EP
                    </div>
                    <span className="font-heading font-bold text-xl tracking-tight">EducationPortal</span>
                </div>
                <div className="flex gap-4">
                    <button className="btn btn-ghost">Log In</button>
                    <button className="btn btn-primary">Get Started</button>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="container pt-20 pb-32 flex flex-col items-center text-center">
                <div className="animate-fade-in space-y-8 max-w-4xl">
                    <div className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-medium text-sm mb-4">
                        🚀 The Future of Learning is Here
                    </div>

                    <h1 className="text-gradient">
                        Unlock Your Potential with<br />
                        Next-Gen Education
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Experience a new era of learning management. Seamless, intuitive, and designed for modern education.
                    </p>

                    <div className="flex gap-4 justify-center mt-8">
                        <button className="btn btn-primary text-lg px-8 py-4">
                            Start Learning Now
                        </button>
                        <button className="btn btn-ghost text-lg px-8 py-4">
                            View Demo
                        </button>
                    </div>
                </div>

                {/* Stats / Proof */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full">
                    {[
                        { label: 'Active Students', value: '10k+' },
                        { label: 'Courses', value: '500+' },
                        { label: 'Instructors', value: '250+' },
                    ].map((stat, index) => (
                        <div key={index} className="glass-panel p-8 text-center hover:bg-white/5 transition-colors">
                            <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                            <div className="text-indigo-400 font-medium tracking-wide">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default LandingPage;
