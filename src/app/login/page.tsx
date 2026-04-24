'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Un lien de connexion a été envoyé à votre adresse email.' });
    }
    setLoading(false);
  };

  return (
    <main className="login-page">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card u-container" 
        style={{ maxWidth: '400px', width: '100%' }}
      >
        <h1 style={{ marginBottom: 'var(--spacing-md)', textAlign: 'center' }}>LexiQuiz</h1>
        <p style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'center', color: '#666' }}>
          Connectez-vous pour commencer votre apprentissage.
        </p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-group__label" htmlFor="email">Adresse Email</label>
            <input
              id="email"
              type="email"
              className="form-group__input"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn--primary" 
            style={{ width: '100%' }}
            disabled={loading}
          >
            {loading ? 'Envoi en cours...' : 'Envoyer le Magic Link'}
          </button>
        </form>

        {message && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`auth-message auth-message--\${message.type}`}
          >
            {message.text}
          </motion.div>
        )}
      </motion.div>
    </main>
  );
}
