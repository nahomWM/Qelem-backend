import { CheckIcon, DownloadIcon, Eye } from "lucide-react";
import React from "react";

const Certificate = ({ filtered }) => {
  return (
    <>
      {filtered.length > 0 ? (
        filtered.map((cert) => (
          <div key={cert.cert_id} className="w-full">
            <div className="bg-white shadow rounded-xl p-5 h-full border border-gray-100">
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">{cert.title}</h3>
                  <p className="text-gray-500 text-sm">{cert.cert_id}</p>
                </div>
              </div>

              {/* Issued Certificate */}
              {cert.issued ? (
                <div className="mt-3 flex-row md:items-center md:justify-between gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div>
                    <p className="text-gray-500 text-sm">
                    Issued on {new Date(cert.issueDate).toLocaleDateString()}
                    </p>
                    <p className="text-green-700 text-sm font-semibold mt-1">
                    {cert.message}
                    </p>
                </div>

                <div className="flex gap-3 mt-3">
                    <a
                    href={cert.verificationUrl || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 rounded-lg text-gray-700 text-sm hover:bg-gray-100 transition"
                    >
                    <Eye size={16} />
                    view
                    </a>

                    <button className="flex items-center gap-1 px-3 py-1.5 bg-[#0b4e4e] text-white rounded-lg text-sm hover:bg-[#093f3f] transition">
                    <DownloadIcon size={16} />
                    Download
                    </button>
                </div>
                </div>

              ) : (
                <p className="text-yellow-600 text-sm mt-3">
                  Pending issuance
                </p>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="w-full">
          <div className="bg-white shadow rounded-xl p-6 text-center text-gray-500">
            No certificates found.
          </div>
        </div>
      )}
    </>
  );
};

export default Certificate;
