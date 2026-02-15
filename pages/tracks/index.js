import { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";

export default function Tracks() {
  
    const [extremeComments, setExtremeComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchComments() {
      setIsLoading(true);
      try {
        let response = await fetch(`https://feedbeebackend.vercel.app/admin/tracks`);
        if (!response.ok) {
          throw new Error('Failed to fetch comments');
        }
        const data = await response.json();
        setExtremeComments(data.comments || []);
        console.log(data.comments);
      } catch (err) {
        console.error('Error fetching comments:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchComments();
  }, []);

  // Function to format date
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return `${date.toLocaleDateString()} (${formatDistanceToNow(date, { addSuffix: true })})`;
    } catch (e) {
      return 'Invalid date';
    }
  };


  return (
    <div className="min-h-screen bg-gray-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 pb-6 border-b border-gray-800">
          <h1 className="text-4xl font-bold text-gray-100">
            <span className="bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">
              Extreme
            </span>{" "}
            Comments Monitoring
          </h1>
          <p className="mt-2 text-gray-400">Recent flagged user submissions</p>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center h-96">
            <div className="animate-pulse flex space-x-4">
              <div className="rounded-full bg-violet-600 h-12 w-12"></div>
            </div>
            <p className="mt-4 text-gray-400 text-sm font-medium">
              Analyzing recent comments...
            </p>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="bg-red-900/20 backdrop-blur-sm border border-red-800/50 rounded-xl p-6 mb-8">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-red-200">Connection Error</h3>
                <p className="mt-1 text-sm text-red-400/80">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !error && extremeComments.length === 0 && (
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-8 text-center backdrop-blur-sm">
            <svg className="mx-auto h-12 w-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-4 text-sm font-medium text-gray-300">No flagged comments</h3>
            <p className="mt-1 text-sm text-gray-500">All submissions appear to be within community guidelines.</p>
          </div>
        )}

        {/* Comments grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {extremeComments.map((comment, index) => (
            <div key={comment.id || index} className="group bg-gray-900/50 border border-gray-800 rounded-xl hover:border-violet-900/50 transition-all duration-300 backdrop-blur-sm">
              <div className="p-6">
                {/* Comment header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-900/30 text-red-400">
                      <svg className="mr-1.5 h-3 w-3 animate-pulse" fill="currentColor" viewBox="0 0 8 8">
                        <circle cx="4" cy="4" r="3" />
                      </svg>
                      extreme Content
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {comment.createdAt ? formatDate(comment.createdAt) : 'N/A'}
                  </span>
                </div>

                {/* Comment content */}
                <div className="mb-6">
                  <p className="text-gray-300 font-mono bg-gray-800/30 p-4 rounded-lg border border-gray-800/50">
                    {comment.comment || "No content available"}
                  </p>
                </div>

                {/* User info grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Student card */}
                  <div className="bg-gray-800/20 p-4 rounded-lg border border-gray-800/30">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-blue-900/30 flex items-center justify-center">
                          <svg className="h-4 w-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-200">Submitted by</h4>
                        <p className="text-sm text-gray-400">
                          {comment.student_id?.name || "Anonymous"}
                        </p>
                        <p className="text-xs text-blue-400 truncate">
                          {comment.student_id?.email || "No email"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Teacher card */}
                  <div className="bg-gray-800/20 p-4 rounded-lg border border-gray-800/30">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-emerald-900/30 flex items-center justify-center">
                          <svg className="h-4 w-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-200">Assigned teacher</h4>
                        <p className="text-sm text-gray-400">
                          {comment.teacher_id?.name || "Unassigned"}
                        </p>
                        <p className="text-xs text-emerald-400 truncate">
                          {comment.teacher_id?.email || "No email"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}