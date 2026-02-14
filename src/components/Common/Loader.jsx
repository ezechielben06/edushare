const Loader = ({ size = 'medium', className = '' }) => {
  const sizes = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
  };

  return (
    <div className={`flex justify-center ${className}`}>
      <div
        className={`${sizes[size]} border-3 border-gray-200 border-t-primary-600 rounded-full animate-spin`}
      />
    </div>
  );
};

export default Loader;