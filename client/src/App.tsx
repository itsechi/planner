import React, { useEffect, useState } from "react";
import DrawingCanvas, { type Stroke } from "./DrawingCanvas";

const API_URL = 'http://localhost:3001/api/strokes';

const App: React.FC = () => {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [loading, setLoading] = useState(true);

  // Load existing strokes on mount
  useEffect(() => {
    const fetchStrokes = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to load");
        const data = await response.json();
        setStrokes(data);
      } catch (error) {
        console.error("Error loading strokes:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStrokes();
  }, []);

  // Save a new stroke to the backend
  const handleStrokeComplete = async (stroke: Stroke) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(stroke),
      });
      if (!response.ok) throw new Error("Failed to save");
      // Optionally update local state with the saved stroke (already done in DrawingCanvas)
    } catch (error) {
      console.error("Error saving stroke:", error);
    }
  };

  if (loading) return <div>Loading drawings...</div>;

  return (
    <div>
      <h1>Drawing App with Apple Pencil</h1>
      <DrawingCanvas
        initialStrokes={strokes}
        onStrokeComplete={handleStrokeComplete}
      />
    </div>
  );
};

export default App;
