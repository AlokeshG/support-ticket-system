import {useState} from "react";
import {createTicket, classify} from "../api";

export default function TicketForm({refresh}) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    priority: ""
  });

  const handleDescriptionBlur = async () => {
    const res = await classify(form.description);
    if (res.suggested_category)
      setForm({...form, ...{
        category: res.suggested_category,
        priority: res.suggested_priority
      }});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTicket(form);
    setForm({title:"", description:"", category:"", priority:""});
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input required maxLength={200}
        placeholder="Title"
        value={form.title}
        onChange={e=>setForm({...form,title:e.target.value})}/>

      <textarea required
        placeholder="Description"
        value={form.description}
        onBlur={handleDescriptionBlur}
        onChange={e=>setForm({...form,description:e.target.value})}/>

      <select value={form.category}
        onChange={e=>setForm({...form,category:e.target.value})}>
        <option value="">Select Category</option>
        <option value="billing">Billing</option>
        <option value="technical">Technical</option>
        <option value="account">Account</option>
        <option value="general">General</option>
      </select>

      <select value={form.priority}
        onChange={e=>setForm({...form,priority:e.target.value})}>
        <option value="">Select Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="critical">Critical</option>
      </select>

      <button type="submit">Submit</button>
    </form>
  );
}