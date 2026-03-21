import { useState } from "react";
import "./edumation.css";

import { Header } from "./Components/Header";
import { TabBar } from "./Components/TabBar";
import { TextPanel } from "./Components/TextPanel";
import { UploadSection } from "./Components/UploadSection";
import { Success } from "./Components/Success";

export const Edumation = () => {
  const [tab, setTab] = useState("pdf");
  const [text, setText] = useState("");
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTextAI = async () => {
    try {
      // loading start
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/text", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      // ❗ check if response ok hai
      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();

      // ❗ safety check
      if (data && data.result) {
        setResult(data.result);
      } else {
        setResult("No response from AI");
      }

    } catch (error) {
      console.error("Error:", error);
      setResult("Something went wrong ❌");
    } finally {
      // loading stop
      setLoading(false);
    }
  };

  const handlePDF = async (file) => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://localhost:5000/api/pdf", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Upload failed");
      }

      const data = await res.json();
      setResult(data.result);

    } catch (error) {
      console.error(error);
      setResult("PDF processing failed ❌");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setDone(false);
    setText("");
    setFiles([]);
    setImages([]);
  };

  return (
    <div className="wrapper">
      <Header />

      {!done ? (
        <>
          <TabBar tab={tab} setTab={setTab} />

          {tab === "text" && (
            <TextPanel text={text} setText={setText} />
          )}

          {tab === "pdf" && (
            <UploadSection
              type="file"
              data={files}
              setData={setFiles}
            />
          )}

          {tab === "image" && (
            <UploadSection
              type="image"
              data={images}
              setData={setImages}
            />
          )}

          <input
            type="file"
            accept=".pdf"
            onChange={(e) => handlePDF(e.target.files[0])}
          />

          <button onClick={handleTextAI} disabled={loading}>
            {loading ? "Generating..." : "🚀 Generate"}
          </button>

          <div>
            <h3>AI Output:</h3>
            {loading ? <p>Loading...</p> : <p>{result}</p>}
          </div>

        </>
      ) : (
        <Success reset={reset} />
      )}
    </div>

  );
}                              