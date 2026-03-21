export const  Success= ({ reset }) => {
  return (
    <div className="success">
      <h2>✅ Video Generated!</h2>
      <button onClick={reset}>Create Another</button>
    </div>
  );
}          