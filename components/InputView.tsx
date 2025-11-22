import React, { useState } from 'react';

interface InputViewProps {
  onSubmit: (url: string) => void;
}

const InputView: React.FC<InputViewProps> = ({ onSubmit }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }
    // Basic validation
    if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
      setError('That doesn\'t look like a YouTube URL');
      return;
    }
    setError('');
    onSubmit(url);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden bg-chef-50">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-10 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-orange-300 rounded-full blur-3xl mix-blend-multiply animate-spin-slow"></div>
        <div className="absolute top-40 right-0 w-72 h-72 bg-yellow-200 rounded-full blur-3xl mix-blend-multiply"></div>
        <div className="absolute -bottom-20 left-20 w-80 h-80 bg-red-200 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in-up">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-sm mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="ml-2 font-bold text-xl text-gray-800 tracking-tight">ChefStream</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
            Turn any video into a <br/>
            <span className="text-orange-600 italic">beautiful recipe.</span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-lg mx-auto">
            Paste a YouTube cooking video URL below, and we'll automatically generate a stylish, printable ingredients list and step-by-step guide.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-red-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-white rounded-full shadow-xl p-2">
            <div className="pl-4 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <input 
              type="text" 
              placeholder="Paste YouTube URL here..." 
              className="flex-1 p-4 bg-transparent outline-none text-gray-800 placeholder-gray-400"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button 
              type="submit" 
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Generate
            </button>
          </div>
          {error && (
            <p className="absolute top-full left-0 w-full text-center mt-2 text-red-500 text-sm animate-bounce">
              {error}
            </p>
          )}
        </form>

        <div className="pt-8 flex justify-center space-x-4 text-sm text-gray-400">
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
            AI Powered
          </span>
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
            Format & Print
          </span>
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
            Free to Use
          </span>
        </div>
      </div>
    </div>
  );
};

export default InputView;