import React, {useState} from 'react';
import axios from 'axios';
export default function Guests(){
  const [file,setFile]=useState(null);
  async function upload(){
    if(!file) return alert('Select CSV');
    const fd = new FormData(); fd.append('file', file);
    await axios.post('/api/guests/upload', fd);
    alert('Uploaded (stub)');
  }
  return (<div style={{padding:20}}>
    <h2>Guests</h2>
    <input type='file' accept='.csv' onChange={e=>setFile(e.target.files[0])} />
    <button onClick={upload}>Upload CSV</button>
  </div>);
}
