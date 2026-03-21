export const UploadSection = ({ type, data, setData }) => {
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    setData(files);
  };

  return (
    <div>
      <input
        type="file"
        multiple
        accept={type === "image" ? "image/*" : ".pdf,.txt"}
        onChange={handleUpload}
      />

      <div className="upload-box">
        <p>Click to upload {type}</p>
      </div>

      {data.length > 0 && (
        <ul>
          {data.map((file, i) => (
            <li key={i}>{file.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}                         