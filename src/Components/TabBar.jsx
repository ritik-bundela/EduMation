export  const TabBar=({ tab, setTab }) => {
  return (
    <div className="tab-bar">
      <button
        className={tab === "pdf" ? "active" : ""}
        onClick={() => setTab("pdf")}
      >
        PDF
      </button>

      <button
        className={tab === "text" ? "active" : ""}
        onClick={() => setTab("text")}
      >
        Text
      </button>

      <button
        className={tab === "image" ? "active" : ""}
        onClick={() => setTab("image")}
      >
        Image
      </button>
    </div>
  );
}                      