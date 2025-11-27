import React, {useState} from 'react';
import axios from 'axios';
export default function Templates(){
  const [name,setName]=useState('');
  const [html,setHtml]=useState('<div><h1>Your Invite</h1></div>');
  async function save(){
    const fd = new FormData();
    fd.append('name', name);
    fd.append('html', html);
    await axios.post('/api/templates/upload', fd);
    alert('Saved');
  }
  return (<div style={{padding:20}}>
    <h2>Templates</h2>
    <input placeholder='Template name' value={name} onChange={e=>setName(e.target.value)} />
    <br/>
    <textarea rows={10} value={html} onChange={e=>setHtml(e.target.value)} style={{width:'80%'}} />
    <br/>
    <button onClick={save}>Save Template</button>
  </div>);
}
