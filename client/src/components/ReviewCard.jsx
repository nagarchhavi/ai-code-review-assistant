export default function ReviewCard({ review }) {
  return (
    <div className="bg-slate-100 rounded-xl p-5 h-[600px] overflow-y-auto">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">🤖 AI Review</h2>

      {review ? (
        <pre className="whitespace-pre-wrap text-sm leading-7">{review}</pre>
      ) : (
        <p className="text-gray-500">
          Your AI review will appear here after clicking
          <strong> Review Code</strong>.
        </p>
      )}
    </div>
  );
}
