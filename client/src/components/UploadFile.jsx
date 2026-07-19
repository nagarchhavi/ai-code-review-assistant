export default function UploadFile({ setCode }) {
  const handleFile = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      setCode(event.target.result);
    };

    reader.readAsText(file);
  };

  return (
    <div className="mt-5">
      <label className="block mb-2 font-semibold">Upload Source Code</label>

      <input
        type="file"
        accept=".js,.jsx,.ts,.tsx,.cpp,.c,.java,.py,.txt"
        onChange={handleFile}
        className="border p-2 rounded w-full"
      />
    </div>
  );
}
