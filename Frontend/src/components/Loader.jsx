// Frontend/src/components/Loader.jsx
const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="relative">
        <div className="h-14 w-14 rounded-full border-4 border-blue-200 animate-spin"></div>
        <div className="absolute top-0 left-0 h-14 w-14 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
      </div>
      <p className="mt-5 text-gray-600 font-medium tracking-wide animate-pulse">
        Loading your experience...
      </p>
    </div>
  );
};

export default Loader;
