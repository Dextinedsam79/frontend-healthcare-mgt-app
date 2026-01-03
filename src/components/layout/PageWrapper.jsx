function PageWrapper({ title, children }) {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">{title}</h1>
      <div className="bg-white rounded shadow p-6">{children}</div>
    </div>
  );
}

export default PageWrapper;
