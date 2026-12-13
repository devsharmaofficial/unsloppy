'use client';
import {useState} from 'react';

export default function HeroStudio(){
  const [finished,setFinished]=useState(true);
  return <figure className="commission-demo" data-finished={finished}>
    <div className="commission-photo" aria-hidden="true"/>
    <div className="book-position">
      <div className="book-print" aria-hidden={!finished}>
        <div>Salt<br/>Water</div>
        <span>Essays from the coast</span>
        <strong>MARA WEST</strong>
      </div>
    </div>
    <figcaption>
      <div><small>Example project</small>“Turn my beach photo into a book cover.”</div>
      <div className="proof-switch" role="group" aria-label="Compare the photo and book cover">
        <button type="button" aria-pressed={!finished} onClick={()=>setFinished(false)}>Photo</button>
        <button type="button" aria-pressed={finished} onClick={()=>setFinished(true)}>Cover</button>
      </div>
    </figcaption>
  </figure>;
}
