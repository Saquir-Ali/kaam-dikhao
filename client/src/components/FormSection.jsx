export default function FormSection() {
    return (
      <div className="w-1/3 p-4 border-r border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold mb-4">Edit Portfolio</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              placeholder="Your name"
            />
          </div>
  
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              placeholder="Web Developer / Designer"
            />
          </div>
  
          <div>
            <label className="block text-sm font-medium text-gray-700">Bio</label>
            <textarea
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              rows="4"
              placeholder="Write something about yourself..."
            />
          </div>
  
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Generate URI
          </button>
        </form>
      </div>
    );
  }
  