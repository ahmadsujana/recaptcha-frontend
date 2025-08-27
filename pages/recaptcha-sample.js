import { useState, useEffect } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';

function RecaptchaSample() {
  const [isVerified, setIsVerified] = useState(false);
  const [token, setToken] = useState('');
  const [mounted, setMounted] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    window.onRecaptchaSuccess = (token) => {
      setToken(token);
      setIsVerified(true);
      setShowModal(true);
    };

    window.onRecaptchaExpired = () => {
      setIsVerified(false);
      setToken('');
    };
  }, []);

  if (!mounted) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isVerified) {
      alert('Please complete reCAPTCHA verification');
      return;
    }

    try {
      const response = await fetch('/api/verify-recaptcha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      });
      
      const result = await response.json();
      alert(result.success ? 'Verification successful!' : 'Verification failed!');
    } catch (error) {
      alert('Error verifying reCAPTCHA');
    }
  };

  return (
    <>
      <Head>
        <title>reCAPTCHA Sample</title>
        <script src="https://www.google.com/recaptcha/api.js" async defer></script>
      </Head>
      
      <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
        <h1>Google reCAPTCHA Sample</h1>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label>
              Email:
              <input type="email" required style={{ width: '100%', padding: '8px' }} />
            </label>
          </div>
          
          <div 
            className="g-recaptcha" 
            data-sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
            data-callback="onRecaptchaSuccess"
            data-expired-callback="onRecaptchaExpired"
          ></div>
          
          <button 
            type="submit" 
            disabled={!isVerified}
            style={{ 
              marginTop: '20px', 
              padding: '10px 20px',
              backgroundColor: mounted && isVerified ? '#4CAF50' : '#ccc'
            }}
          >
            Submit
          </button>
        </form>
        
        {mounted && isVerified && <p style={{ color: 'green' }}>✓ reCAPTCHA verified</p>}
      </div>

      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
          alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{
            backgroundColor: 'white', padding: '20px', borderRadius: '8px',
            maxWidth: '500px', width: '90%'
          }}>
            <h3>reCAPTCHA Token</h3>
            <textarea 
              value={token}
              readOnly
              style={{ width: '100%', height: '100px', marginBottom: '10px' }}
            />
            <div>
              <button 
                onClick={() => navigator.clipboard.writeText(token)}
                style={{ marginRight: '10px', padding: '8px 16px' }}
              >
                Copy
              </button>
              <button 
                onClick={() => setShowModal(false)}
                style={{ padding: '8px 16px' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default dynamic(() => Promise.resolve(RecaptchaSample), {
  ssr: false
});