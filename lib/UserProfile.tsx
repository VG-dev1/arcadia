"use client";

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export const UserProfile: React.FC = () => {
  const { userProfile, loading } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('arcadia:logout', '1');
      }
      await signOut(auth);
      router.replace('/');
    } catch (error) {
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('arcadia:logout');
      }
      alert('Error logging out: ' + (error as any).message);
    }
  };

  const displayName = userProfile?.username || userProfile?.email || 'User';
  const initials = displayName
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  console.log('Auth debug:', {
    displayName,
    userProfile,
    initials,
  });

  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
      {displayName != "User" ? (
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            padding: '10',
            fontFamily: 'var(--font-geist-sans), sans-serif',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              color: '#000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '12px',
              flexShrink: 0,
            }}
          >
            {initials}
          </div>

          <span style={{ fontSize: '13px', letterSpacing: '0.5px' }}>
            {userProfile?.username}
          </span>
        </button>
      ) : (
        <button 
          onClick={() => router.push("/auth")}
          style={{
          backgroundColor: "white", 
          color: "black", 
          border: "none",
          padding: "9px 15px", 
          borderRadius: "6px", 
          fontSize: "16px",
          fontWeight: "600", 
          cursor: "pointer"
        }}>
          Sign in
        </button>
      )}

      {showDropdown && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: '8px',
            backgroundColor: '#111',
            border: '1px solid #fff',
            borderRadius: '6px',
            overflow: 'hidden',
            minWidth: '160px',
            zIndex: 1000,
          }}
        >
          <button
            onClick={() => { setShowDropdown(false); router.push('/settings'); }}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: 'none',
              border: 'none',
              borderBottom: '1px solid #1a1a1a',
              color: '#fff',
              textAlign: 'left',
              cursor: 'pointer',
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: '13px',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.backgroundColor = '#1a1a1a';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.backgroundColor = 'transparent';
            }}
          >
            Settings
          </button>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '12px 16px',
              background: 'none',
              border: 'none',
              color: '#fff',
              textAlign: 'left',
              cursor: 'pointer',
              fontFamily: 'var(--font-geist-sans), sans-serif',
              fontSize: '13px',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.backgroundColor = '#1a1a1a';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.backgroundColor = 'transparent';
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};
