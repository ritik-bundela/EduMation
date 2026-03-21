import { useState } from "react";
import "./edumation.css";

import { Header } from "./Components/Header";
import { TabBar } from "./Components/TabBar";
import {TextPanel} from "./Components/TextPanel";
import { UploadSection } from "./Components/UploadSection";
import {Success} from "./Components/Success";

export const  Edumation = () => {
  const [tab, setTab] = useState("pdf");
  const [text, setText] = useState("");
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);
  const [done, setDone] = useState(false);

  const handleGenerate = () => {
    setTimeout(() => setDone(true), 1500);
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

          <button className="generate-btn" onClick={handleGenerate}>
            🚀 Generate Video
          </button>
        </>
      ) : (
        <Success reset={reset} />
      )}
    </div>
  );
}                                                                                         