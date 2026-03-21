export  const TextPanel=({ text, setText }) => {
  return (
    <div>
      <textarea
        placeholder="Paste your text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}                 