import {useEffect, useState} from "react";
import {getStats} from "../api";

export default function StatsDashboard() {
  const [stats,setStats] = useState({});

  useEffect(()=>{
    getStats().then(setStats);
  },[]);

  return (
    <div>
      <h2>Total: {stats.total_tickets}</h2>
      <h3>Open: {stats.open_tickets}</h3>
      <h3>Avg/day: {stats.avg_tickets_per_day}</h3>
    </div>
  );
}

