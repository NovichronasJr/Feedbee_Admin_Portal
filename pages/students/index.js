"use client"

import { useState } from "react"
import axios from 'axios';

export default function AddStudents() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setIsSubmitting(true);

        try {
            const response = await axios.post('https://feedbeebackend.vercel.app/add-students', {
                name,
                email
            });
            console.log(response);
            setMessage({ text: "Student registered successfully!", type: "success" });
            setName("");
            setEmail("");
        } catch (error) {
            setMessage({ 
                text: error.response?.data?.message || `Error: ${error.message}`,
                type: "error"
            });
            setName("");
            setEmail("");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-4">
                        Student Enrollment Portal
                    </h1>
                    <p className="text-xl text-indigo-200 max-w-2xl mx-auto">
                        Join our learning community and unlock your potential with world-class education resources.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Benefits List */}
                    <div className="space-y-8 bg-indigo-800/30 p-8 rounded-xl border border-indigo-700 backdrop-blur-sm">
                        <h2 className="text-2xl font-semibold text-white mb-6">
                            Student Benefits
                        </h2>
                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 p-2 bg-cyan-500/20 rounded-lg">
                                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-1">Secure Learning</h3>
                                    <p className="text-indigo-300">Your data is protected with enterprise-grade security measures</p>
                                </div>
                            </div>           
                        </div>
                    </div>

                    {/* Registration Form */}
                    <div className="bg-indigo-800/50 p-8 rounded-xl shadow-2xl border border-indigo-700 backdrop-blur-sm">
                        <h2 className="text-2xl font-semibold text-white mb-8 text-center">
                            Student Registration
                        </h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-indigo-200 mb-3">
                                    Full Name
                                    <span className="text-red-400 ml-1">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-indigo-700/40 border border-indigo-600 rounded-xl 
                                                text-white placeholder-indigo-300 focus:ring-2 focus:ring-cyan-500 
                                                focus:border-transparent outline-none transition-all"
                                        placeholder="Alex Johnson"
                                        required
                                    />
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                        <svg className="w-5 h-5 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-indigo-200 mb-3">
                                    Email Address
                                    <span className="text-red-400 ml-1">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-indigo-700/40 border border-indigo-600 rounded-xl 
                                                text-white placeholder-indigo-300 focus:ring-2 focus:ring-cyan-500 
                                                focus:border-transparent outline-none transition-all"
                                        placeholder="alex.johnson@example.com"
                                        required
                                    />
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                        <svg className="w-5 h-5 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3.5 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 
                                        text-white font-semibold rounded-xl transition-all duration-300 transform 
                                        hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-cyan-400 
                                        focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center justify-center space-x-3">
                                        <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                                        <span>Creating Account...</span>
                                    </div>
                                ) : (
                                    <span className="flex items-center justify-center space-x-2">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                        </svg>
                                        <span>Register</span>
                                    </span>
                                )}
                            </button>

                            {/* Status Message */}
                            {message.text && (
                                <div className={`animate-fade-in-up p-4 rounded-xl text-sm border ${
                                    message.type === "success" 
                                        ? "bg-green-900/20 text-green-400 border-green-800/50" 
                                        : "bg-red-900/20 text-red-400 border-red-800/50"
                                    }`}
                                >
                                    <div className="flex items-center space-x-3">
                                        {message.type === "success" ? (
                                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                            </svg>
                                        )}
                                        <span>{message.text}</span>
                                    </div>
                                </div>
                            )}
                        </form>

                    </div>
                </div>

                {/* Footer Note */}
                <p className="text-center text-indigo-400 mt-12 text-sm">
                    By registering, you agree to our 
                    <span className="text-white hover:text-cyan-300 ml-1 underline">terms of service</span> and 
                    <span className="text-white hover:text-cyan-300 ml-1 underline">privacy policy</span>.
                </p>
            </div>
        </div>
    )
}