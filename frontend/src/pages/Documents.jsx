import { useEffect, useState } from "react";
import { getDocuments } from "../services/documentService";
import { uploadDocument } from "../services/uploadService";
import { deleteDocument } from "../services/deleteDocumentService";
import { downloadDocument } from "../services/downloadDocumentService";
import { searchDocuments } from "../services/searchService";
function Documents() {
  const [documents, setDocuments] = useState([]);
  const [file, setFile] = useState(null);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const data = await getDocuments();
      setDocuments(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please Select File");
      return;
    }

    try {
      await uploadDocument(file);

      alert("Upload Success");

      setFile(null);

      fetchDocuments();
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    }
  };


  const handleDelete = async (id) => {
  try {
    await deleteDocument(id);

    alert("Delete Success");

    fetchDocuments();
  } catch (error) {
    console.log(error);
    alert("Delete Failed");
  }
};

const handleSearch = async () => {
  try {
    if (!keyword.trim()) {
      fetchDocuments();
      return;
    }

    const data = await searchDocuments(keyword);

    setDocuments(data);
  } catch (error) {
    console.log(error);
  }
};

const handleDownload = async (id, fileName) => {
  try {
    const response = await downloadDocument(id);

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link = document.createElement("a");

    link.href = url;
    link.setAttribute(
      "download",
      fileName
    );

    document.body.appendChild(link);

    link.click();

    link.remove();
  } catch (error) {
    console.log(error);
    alert("Download Failed");
  }
};
  
  return (
  <div className="container py-4">

    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body text-center">

        <h1
          style={{
            color: "#4b2a87",
            fontWeight: "700",
          }}
        >
          📄 Documents
        </h1>

        <p className="text-muted">
          Upload, search, download and manage your documents.
        </p>

      </div>
    </div>

    {/* Search Card */}
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">

        <h5 className="mb-3">
          🔍 Search Documents
        </h5>

        <div className="d-flex gap-2">

          <input
            type="text"
            className="form-control"
            placeholder="Search documents..."
            value={keyword}
            onChange={(e) =>
              setKeyword(e.target.value)
            }
          />

          <button
            className="btn btn-primary"
            onClick={handleSearch}
          >
            Search
          </button>

        </div>

      </div>
    </div>

    {/* Upload Card */}
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">

        <h5 className="mb-3">
          ⬆ Upload Document
        </h5>

        <div className="d-flex gap-3">

          <input
            type="file"
            className="form-control"
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          <button
            className="btn btn-success"
            onClick={handleUpload}
          >
            Upload
          </button>

        </div>

      </div>
    </div>

    {/* Documents List */}
    <div className="card shadow-sm border-0">
      <div className="card-body">

        <h5 className="mb-4">
          📂 My Documents
        </h5>

        {documents.length === 0 ? (

          <div className="text-center py-4">
            <h6 className="text-muted">
              No Documents Found
            </h6>
          </div>

        ) : (

          documents.map((doc) => (

            <div
              key={doc.id}
              className="card mb-3 border-0 shadow-sm"
            >
              <div className="card-body d-flex justify-content-between align-items-center">

                <div>
                  <h6 className="mb-0">
                    📄 {doc.file_name}
                  </h6>
                </div>

                <div className="d-flex gap-2">

                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      handleDownload(
                        doc.id,
                        doc.file_name
                      )
                    }
                  >
                    Download
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      handleDelete(doc.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>
            </div>

          ))

        )}

      </div>
    </div>

  </div>
);
}

export default Documents;