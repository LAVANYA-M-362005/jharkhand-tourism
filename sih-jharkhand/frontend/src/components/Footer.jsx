import React from 'react';

export default function Footer(){
  return (
    <footer style={{marginTop:'auto'}}>
      <div className="container" style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 16px'}}>
        <div className="small">© {new Date().getFullYear()} Jharkhand Tourism — Dev Preview</div>
        <div className="small">Built for SIH25032</div>
      </div>
    </footer>
  );
}
