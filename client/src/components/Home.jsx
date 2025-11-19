import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  // Load paste data when editing
 useEffect(() => {
  async function fetchPaste() {
    if (!pasteId) return;

    try {
      const res = await fetch(`http://localhost:3500/api/notes/${pasteId}`);
      const data = await res.json();

      if (data) {
        setTitle(data.title || "");
        setValue(data.content || "");
      }
    } catch (err) {
      console.error("Error fetching paste", err);
    }
  }

  fetchPaste();
}, [pasteId]);


  // CREATE or UPDATE paste
  async function createOrUpdatePaste() {
    const noteData = { title, content: value };

    try {
      const response = await fetch(
        pasteId
          ? `http://localhost:3500/api/notes/${pasteId}`
          : "http://localhost:3500/api/notes",
        {
          method: pasteId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(noteData),
        }
      );

      if (!response.ok) {
        console.error("Server error saving note");
        return;
      }

      const savedNote = await response.json();
      console.log("Saved:", savedNote);

      // Alerts
      if (pasteId) {
        alert("Paste Updated Successfully!");
      } else {
        alert("Paste Created Successfully!");
      }

      // Clear fields
      setTitle("");
      setValue("");

      // Remove pasteId from URL after update
      setSearchParams({});
    } catch (error) {
      console.error("Network or CORS error:", error);
    }
  }

  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between">
        <input
          className="p-2 rounded-2xl mt-2 w-[62%] pl-4"
          type="text"
          placeholder="Enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={createOrUpdatePaste}
          className="p-2 rounded-2xl mt-2 bg-blue-200 hover:bg-blue-300"
        >
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>
      </div>

      <div className="mt-4">
        <textarea
          className="p-2 rounded-2xl mt-4 min-w-[500px] p-4"
          value={value}
          placeholder="Enter content here"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  );
};

export default Home;
