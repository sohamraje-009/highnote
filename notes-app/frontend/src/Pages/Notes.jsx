import { useState, useEffect } from "react";
import API from "../utils/api";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    const { data } = await API.get("/notes");
    setNotes(data);
  };

  const addNote = async () => {
    if (!content.trim()) return;
    await API.post("/notes", { content });
    setContent("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await API.delete(`/notes/${id}`);
    fetchNotes();
  };

  useEffect(() => { fetchNotes(); }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">My Notes</h1>
      <div className="flex mt-4">
        <input className="border p-2 flex-1" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write a note..." />
        <button className="bg-blue-500 text-white px-4 ml-2" onClick={addNote}>Add</button>
      </div>
      <ul className="mt-4 space-y-2">
        {notes.map(note => (
          <li key={note._id} className="border p-2 flex justify-between">
            {note.content}
            <button onClick={() => deleteNote(note._id)} className="text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}