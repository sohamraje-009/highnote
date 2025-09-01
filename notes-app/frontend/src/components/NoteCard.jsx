// src/components/NoteCard.jsx
import { Card, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { Trash2 } from "lucide-react";

export default function NoteCard({ note, onDelete }) {
  return (
    <Card className="relative group p-4 rounded-2xl shadow-sm border border-zinc-200 bg-white hover:shadow-md transition">
      <CardContent>
        <p className="text-zinc-800 whitespace-pre-wrap">{note.text}</p>
      </CardContent>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(note.id)}
        className="absolute top-3 right-3 text-zinc-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
        aria-label="Delete note"
      >
        <Trash2 className="h-5 w-5" />
      </Button>
    </Card>
  );
}