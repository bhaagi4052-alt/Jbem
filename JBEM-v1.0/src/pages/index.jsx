import React from 'react';
import HeroStats from '../components/HeroStats';

export default function Home(){
 return (
 <main style={{maxWidth:'1100px',margin:'auto',padding:'3rem'}}>
  <h1>Java Backend Engineering Mastery</h1>
  <p>From Beginner to Enterprise Architect</p>
  <HeroStats/>
  <p style={{marginTop:'2rem'}}>
    <a href='/docs/intro'>Start Learning</a>
  </p>
 </main>);
}
