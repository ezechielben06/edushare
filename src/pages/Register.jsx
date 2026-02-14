import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import RegisterForm from '../components/Auth/RegisterForm';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (userData) => {
    setLoading(true);
    setError('');
    
    try {
      const result = await register(userData);
      if (!result.success) {
        setError(result.message || "Erreur d'inscription");
      }
    } catch (err) {
      setError('Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center size-16 bg-primary-600 text-white rounded-full mb-4">
            <BookOpen size={32} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            Rejoindre EduShare
          </h2>
          <p className="text-gray-600 mt-2">
            Créez votre compte étudiant
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Register form */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <RegisterForm onSubmit={handleRegister} loading={loading} />
          
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Déjà un compte ?{' '}
              <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                Se connecter
              </Link>
            </p>
          </div>
        </div>

        {/* Additional info */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            En créant un compte, vous acceptez nos{' '}
            <a href="#" className="text-primary-600 hover:text-primary-700">
              conditions d'utilisation
            </a>{' '}
            et notre{' '}
            <a href="#" className="text-primary-600 hover:text-primary-700">
              politique de confidentialité
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register; // <-- export default