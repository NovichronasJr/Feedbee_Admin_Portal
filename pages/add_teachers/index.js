"use client"

import { useState } from "react"
import axios from 'axios';

export default function AddTeachers() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState(null);
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setIsSubmitting(true);

        const formdata = new FormData();
        formdata.append('name', name);
        formdata.append('email', email);
        if (image) {
            formdata.append('teacher_image', image);
        }

        try {
            const response = await axios.post('https://feedbeebackend.vercel.app/add-teachers', formdata, {
                headers: { 'Content-Type': "multipart/form-data" },
            });
            setMessage({ text: "Teacher added successfully!", type: "success" });
            setName("");
            setEmail("");
            setImage(null);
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
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
                        Join The Educational Team
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                     Add teacher profiles to our platform and connect with students worldwide.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Feature List */}
                    <div className="space-y-8 bg-gray-800/30 p-8 rounded-xl border border-gray-700 backdrop-blur-sm">
                        <h2 className="text-2xl font-semibold text-white mb-6">
                            Why Register Teachers?
                        </h2>
                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 p-2 bg-blue-500/20 rounded-lg">
                                    <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-1">Local Recognition</h3>
                                    <p className="text-gray-400">Build your reputation within our school community and connect with local students</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 p-2 bg-purple-500/20 rounded-lg">
                                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-1">Advanced Analytics</h3>
                                    <p className="text-gray-400">Track engagement metrics and student feedback in real-time</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 p-2 bg-green-500/20 rounded-lg">
                                    <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-1">Secure Platform</h3>
                                    <p className="text-gray-400">Enterprise-grade security protecting all personal data</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Registration Form */}
                    <div className="bg-gray-800/70 p-8 rounded-xl shadow-2xl border border-gray-700 backdrop-blur-sm">
                        <h2 className="text-2xl font-semibold text-white mb-8 text-center">
                            Teacher Registration Form
                        </h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-3">
                                    Full Name
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl 
                                                text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 
                                                focus:border-transparent outline-none transition-all"
                                        placeholder="Dr. Sarah Johnson"
                                        required
                                    />
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-3">
                                    Email Address
                                    <span className="text-red-500 ml-1">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl 
                                                text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 
                                                focus:border-transparent outline-none transition-all"
                                        placeholder="sarah.johnson@example.com"
                                        required
                                    />
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-3">
                                    Professional Photo
                                    <span className="text-gray-500 ml-2">(optional)</span>
                                </label>
                                <label className="flex flex-col items-center px-4 py-8 bg-gray-700/30 border-2 border-dashed 
                                            border-gray-600 rounded-xl cursor-pointer hover:border-purple-500 
                                            hover:bg-gray-600/20 transition-all duration-300 group">
                                    <div className="relative">
                                        <svg className="w-10 h-10 text-gray-400 mb-3 group-hover:text-purple-400 transition-colors" 
                                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        {image && (
                                            <div className="absolute -top-2 -right-2 bg-purple-500 rounded-full p-1">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                    <span className="text-sm text-gray-400 group-hover:text-gray-300 text-center transition-colors">
                                        {image ? image.name : "Upload high-quality portrait (JPEG/PNG)"}
                                    </span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setImage(e.target.files[0])}
                                        className="hidden"
                                    />
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3.5 px-6 bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 
                                        text-white font-semibold rounded-xl transition-all duration-300 transform 
                                        hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-purple-500 
                                        focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center justify-center space-x-3">
                                        <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                                        <span>Registering Educator...</span>
                                    </div>
                                ) : (
                                    <span className="flex items-center justify-center space-x-2">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                        </svg>
                                        <span>Complete Registration</span>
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
                <p className="text-center text-gray-500 mt-12 text-sm">
                    All registrations are subject to verification. By submitting this form, you agree to our 
                    <span className="text-purple-400 hover:text-purple-300 ml-1 underline">educator terms of service</span>.
                </p>
            </div>
        </div>
    )
}