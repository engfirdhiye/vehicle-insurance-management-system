import { useEffect, useState } from "react";
import {
  FaDownload,
  FaFolderOpen,
  FaPlus,
  FaSearch,
  FaTrash,
} from "react-icons/fa";
import API from "../../services/api";

const initialFormData = {
  customer_id: "",
  policy_id: "",
  claim_id: "",
  document_type: "Insurance Certificate",
};

const documentTypes = [
  "Insurance Certificate",
  "Claim Document",
  "Vehicle Registration",
  "National ID",
  "Payment Receipt",
];

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState(initialFormData);
  const [documentFile, setDocumentFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const getDocuments = async () => {
    try {
      setLoading(true);
      const res = await API.get("/documents");
      setDocuments(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    Promise.all([
      API.get("/documents"),
      API.get("/customers"),
      API.get("/policies"),
      API.get("/claims"),
    ])
      .then(([documentsRes, customersRes, policiesRes, claimsRes]) => {
        if (isMounted) {
          setDocuments(documentsRes.data);
          setCustomers(customersRes.data);
          setPolicies(policiesRes.data);
          setClaims(claimsRes.data);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!documentFile) {
      return;
    }

    const uploadData = new FormData();
    uploadData.append("customer_id", formData.customer_id);
    uploadData.append("policy_id", formData.policy_id);
    uploadData.append("claim_id", formData.claim_id);
    uploadData.append("document_type", formData.document_type);
    uploadData.append("document", documentFile);

    try {
      setUploading(true);
      await API.post("/documents/upload", uploadData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFormData(initialFormData);
      setDocumentFile(null);
      e.target.reset();
      getDocuments();
    } catch (error) {
      console.log(error);
    } finally {
      setUploading(false);
    }
  };

  const deleteDocument = async (id) => {
    if (window.confirm("Delete this document?")) {
      try {
        await API.delete(`/documents/${id}`);
        getDocuments();
      } catch (error) {
        console.log(error);
      }
    }
  };

  const formatDate = (date) => {
    if (!date) {
      return "";
    }

    return new Date(date).toLocaleString();
  };

  const getCustomerLabel = (customerId) => {
    const customer = customers.find((item) => String(item.id) === String(customerId));

    if (!customer) {
      return customerId ? `Customer #${customerId}` : "-";
    }

    return `${customer.full_name} (${customer.email})`;
  };

  const getPolicyLabel = (policyId) => {
    const policy = policies.find((item) => String(item.id) === String(policyId));

    if (!policy) {
      return policyId ? `Policy #${policyId}` : "-";
    }

    return `${policy.policy_number} (${policy.plate_number})`;
  };

  const getClaimLabel = (claimId) => {
    const claim = claims.find((item) => String(item.id) === String(claimId));

    if (!claim) {
      return claimId ? `Claim #${claimId}` : "-";
    }

    return `${claim.claim_number} (${claim.policy_number} - ${claim.plate_number})`;
  };

  const filteredDocuments = documents.filter((document) => {
    const term = search.toLowerCase();
    const customerLabel = getCustomerLabel(document.customer_id).toLowerCase();
    const policyLabel = getPolicyLabel(document.policy_id).toLowerCase();
    const claimLabel = getClaimLabel(document.claim_id).toLowerCase();

    return (
      document.document_type?.toLowerCase().includes(term) ||
      document.file_name?.toLowerCase().includes(term) ||
      customerLabel.includes(term) ||
      policyLabel.includes(term) ||
      claimLabel.includes(term)
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-900">
            <FaFolderOpen className="text-xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Documents</h1>
            <p className="mt-1 text-slate-500">
              Upload and manage insurance documents
            </p>
          </div>
        </div>

        <div className="relative w-full lg:max-w-md">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search type, file, customer, policy, or claim..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-700 shadow-sm outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-100"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-900 text-white">
            <FaPlus />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Upload Document</h2>
            <p className="text-sm text-slate-500">Attach customer, policy, or claim files</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Customer</label>
            <select
              name="customer_id"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.customer_id}
              onChange={handleChange}
              required
            >
              <option value="">Select customer</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.full_name} ({customer.email})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Policy</label>
            <select
              name="policy_id"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.policy_id}
              onChange={handleChange}
            >
              <option value="">Select policy</option>
              {policies.map((policy) => (
                <option key={policy.id} value={policy.id}>
                  {policy.policy_number} ({policy.plate_number})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Claim</label>
            <select
              name="claim_id"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.claim_id}
              onChange={handleChange}
            >
              <option value="">Select claim</option>
              {claims.map((claim) => (
                <option key={claim.id} value={claim.id}>
                  {claim.claim_number} ({claim.policy_number} - {claim.plate_number})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Document Type</label>
            <select
              name="document_type"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
              value={formData.document_type}
              onChange={handleChange}
              required
            >
              {documentTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Document File</label>
            <input
              type="file"
              name="document"
              className="w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 file:mr-4 file:rounded-xl file:border-0 file:bg-blue-100 file:px-4 file:py-2 file:font-semibold file:text-blue-900 hover:file:bg-blue-200 focus:outline-none focus:ring-4 focus:ring-blue-100"
              onChange={(e) => setDocumentFile(e.target.files[0])}
              required
            />
          </div>

          <button className="flex items-center justify-center gap-2 rounded-2xl bg-blue-900 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800 md:col-span-2 xl:col-span-3">
            <FaPlus />
            {uploading ? "Uploading..." : "Upload Document"}
          </button>
        </form>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Documents List</h2>
            <p className="text-sm text-slate-500">
              {filteredDocuments.length} uploaded documents
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px]">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">File Name</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Document Type</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Customer</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Policy</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Claim</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Uploaded At</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-600">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDocuments.map((document) => (
                <tr key={document.id} className="border-t border-slate-100 transition hover:bg-blue-50/40">
                  <td className="max-w-xs px-6 py-4 font-bold text-blue-900">
                    <span className="block truncate">{document.file_name}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-700">{document.document_type}</td>
                  <td className="px-6 py-4 text-slate-700">{getCustomerLabel(document.customer_id)}</td>
                  <td className="px-6 py-4 text-slate-700">{getPolicyLabel(document.policy_id)}</td>
                  <td className="px-6 py-4 text-slate-700">{getClaimLabel(document.claim_id)}</td>
                  <td className="px-6 py-4 text-slate-700">{formatDate(document.uploaded_at)}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <a
                        href={`http://localhost:5000${document.file_path}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-900 transition hover:bg-blue-200"
                      >
                        <FaDownload />
                      </a>
                      <button
                        onClick={() => deleteDocument(document.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-700 transition hover:bg-red-200"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && filteredDocuments.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-slate-500">
                    No documents found
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-slate-500">
                    Loading documents...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Documents;



