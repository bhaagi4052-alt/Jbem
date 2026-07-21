import React from 'react';
export default function ChapterFooter({next}){
 return <footer style={{marginTop:'3rem',borderTop:'1px solid #ddd',paddingTop:'1rem'}}>
   <a href={next}>Next Chapter →</a>
 </footer>;
}
