import { useEffect, useState } from "react";

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const fetchContacts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/contacts");
      const data = await res.json();

      // 🔒 SAFETY CHECK
      if (Array.isArray(data)) {
        setContacts(data);
      } else {
        setContacts([]);
        console.error("API did not return array:", data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setContacts([]);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Name and Email required");
      return;
    }

    await fetch("http://localhost:5000/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    alert("Contact Saved");
    setForm({ name: "", email: "", phone: "", message: "" });
    fetchContacts();
  };

  const deleteContact = async (id) => {
    await fetch(`http://localhost:5000/api/contacts/${id}`, {
      method: "DELETE"
    });
    fetchContacts();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Contact Form</h2>

      <form onSubmit={submitHandler}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <br />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <br />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <br />

        <textarea
          placeholder="Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <br />

        <button type="submit">Submit</button>
      </form>

      <h2>Contact List</h2>

      {/* 🔒 SAFE RENDERING */}
      {Array.isArray(contacts) &&
        contacts.map((c) => (
          <div key={c._id}>
            {c.name} - {c.email}
            <button onClick={() => deleteContact(c._id)}>Delete</button>
          </div>
        ))}
    </div>
  );
}

export default App;
