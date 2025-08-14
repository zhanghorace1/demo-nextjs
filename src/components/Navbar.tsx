// src/components/Navbar.tsx
// A simple navigation bar component for the demo project.
// Shows links to Home and About pages.

import Link from 'next/link';
import React from 'react';

const Navbar: React.FC = () => (
  <nav style={{ padding: '1rem', borderBottom: '1px solid #eee', marginBottom: '2rem' }}>
    <Link href="/" style={{ marginRight: '1rem' }}>Home</Link>
    <Link href="/users" style={{ marginRight: '1rem' }}>Users</Link>
    <Link href="/about" style={{ marginRight: '1rem' }}>About</Link>
    <Link href="/contact" style={{ marginRight: '1rem' }}>Contact</Link>
  </nav>
);

export default Navbar;
