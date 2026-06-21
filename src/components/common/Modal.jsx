function Modal({ title, message, actions, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
      <div className="w-full max-w-xl rounded-3xl border border-slate-700/80 bg-slate-900/95 p-6 shadow-glass backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-100">{title}</h3>
            <p className="mt-2 text-sm text-slate-400">{message}</p>
          </div>
          <button onClick={onClose} className="rounded-full bg-slate-800 px-3 py-2 text-slate-300 transition hover:bg-slate-700">
            Close
          </button>
        </div>
        <div className="mt-6">{children}</div>
        <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
      </div>
    </div>
  );
}

export default Modal;
