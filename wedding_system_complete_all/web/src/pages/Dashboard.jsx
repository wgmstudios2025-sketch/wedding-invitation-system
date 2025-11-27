import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Dashboard(){
  const [summary, setSummary] = useState(null);
  useEffect(()=>{ fetch(); },[]);
  async function fetch(){
    const res = await axios.get('/api/dashboard/summary/1');
    setSummary(res.data);
  }
  return (<div style={{padding:20}}>
    <h2>Dashboard</h2>
    {summary ? (<div>
      <div>Guests: {summary.guests}</div>
      <div>Invites: {summary.invites}</div>
      <div>RSVPs: {summary.rsvps}</div>
      <div>Contributions: {summary.contributions}</div>
    </div>) : (<div>Loading...</div>)}
  </div>);
}
