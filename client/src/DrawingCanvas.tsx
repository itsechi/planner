import React, { useRef, useEffect, useState, useCallback } from 'react';

// Types for a drawing stroke
export interface Point {
  x: number;
  y: number;
  pressure: number; // 0..1 from Apple Pencil
}

export interface Stroke {
  points: Point[];
  color: string;    // you could vary this per stroke
  width: number;    // base width (will be multiplied by pressure)
}

interface DrawingCanvasProps {
  // Optional: pass an existing array of strokes (e.g., loaded from backend)
  initialStrokes?: Stroke[];
  // Callback when a new stroke is completed (e.g., to save it)
  onStrokeComplete?: (stroke: Stroke) => void;
}

const DrawingCanvas: React.FC<DrawingCanvasProps> = ({
  initialStrokes = [],
  onStrokeComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [strokes, setStrokes] = useState<Stroke[]>(initialStrokes);
  const [currentStroke, setCurrentStroke] = useState<Point[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  // Redraw the canvas whenever strokes or currentStroke changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Helper to draw a single stroke
  const drawStroke = (ctx: CanvasRenderingContext2D, stroke: Stroke) => {
    const { points, color, width } = stroke;
    if (points.length < 2) return;

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Move to first point
    ctx.moveTo(points[0].x, points[0].y);

    // Draw lines to subsequent points
    for (let i = 1; i < points.length; i++) {
      // Optionally adjust line width based on pressure
      // ctx.lineWidth = width * points[i].pressure;
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();
  };

    // Draw all completed strokes
    strokes.forEach(stroke => drawStroke(ctx, stroke));

    // Draw the current stroke (if any)
    if (currentStroke.length > 1) {
      drawStroke(ctx, { points: currentStroke, color: '#000', width: 2 });
    }
  }, [strokes, currentStroke]);



  // Convert a PointerEvent to canvas coordinates
  const getCanvasPoint = useCallback((e: React.PointerEvent): Point => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    // Scale coordinates to canvas internal resolution
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      pressure: e.pressure, // Apple Pencil provides 0..1
    };
  }, []);

  // Pointer event handlers
const handlePointerDown = useCallback(
  (e: React.PointerEvent) => {
    // Optional: still filter out touch if you don't want finger drawing
    // if (e.pointerType === 'touch') return;
    
    e.preventDefault();
    setIsDrawing(true);
    const point = getCanvasPoint(e);
    setCurrentStroke([point]);
  },
  [getCanvasPoint]
);

const handlePointerMove = useCallback(
  (e: React.PointerEvent) => {
    if (!isDrawing) return;
    // Optionally still exclude touch
    // if (e.pointerType === 'touch') return;

    e.preventDefault();
    const point = getCanvasPoint(e);
    setCurrentStroke(prev => [...prev, point]);
  },
  [isDrawing, getCanvasPoint]
);

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!isDrawing) return;
      e.preventDefault();
      setIsDrawing(false);

      // Create a stroke object from the collected points
      const newStroke: Stroke = {
        points: currentStroke,
        color: '#000',
        width: 2, // base width; you could also compute an average pressure
      };

      // Add to local state
      setStrokes(prev => [...prev, newStroke]);

      // Notify parent (e.g., to save to backend)
      if (onStrokeComplete) {
        onStrokeComplete(newStroke);
      }

      // Clear current stroke
      setCurrentStroke([]);
    },
    [isDrawing, currentStroke, onStrokeComplete]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent) => {
      // If the pen leaves the canvas while drawing, finish the stroke
      if (isDrawing) {
        handlePointerUp(e);
      }
    },
    [isDrawing, handlePointerUp]
  );

  // Clear all strokes (useful for testing)
  const clearCanvas = useCallback(() => {
    setStrokes([]);
    setCurrentStroke([]);
  }, []);

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        style={{
          border: '1px solid #ccc',
          touchAction: 'none', // Prevents scrolling while drawing
          width: '100%',
          height: 'auto',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
      />
      <button onClick={clearCanvas}>Clear</button>
    </div>
  );
};

export default DrawingCanvas;